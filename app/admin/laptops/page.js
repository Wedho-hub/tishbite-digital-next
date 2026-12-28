"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { authFetch, resolveUploadUrl } from "@/lib/adminApi";
import { STORE_CATEGORIES, DEFAULT_STORE_CATEGORY } from "@/lib/storeCategories";
import { FaEdit, FaTrash, FaTimes } from "react-icons/fa";

export default function ManageLaptopsPage() {
  const [laptops, setLaptops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [editing, setEditing] = useState(null);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [condition, setCondition] = useState("");
  const [specs, setSpecs] = useState("");
  const [price, setPrice] = useState("");
  const [status, setStatus] = useState("available");
  const [images, setImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);

  const fetchLaptops = async (pg = page) => {
    setError("");
    try {
      const res = await authFetch(`/api/laptops?page=${pg}&limit=10`);
      if (!res.ok) throw new Error("Failed to load gadgets");
      const data = await res.json();
      setLaptops(data.data || data);
      setTotalPages(data.totalPages || 1);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    (async () => {
      await fetchLaptops(page);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  const resetForm = () => {
    setEditing(null);
    setTitle(""); setCategory(""); setCondition(""); setSpecs(""); setPrice(""); setStatus("available");
    setImages([]); setImagePreviews([]);
    setError("");
  };

  const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

  const handleImageChange = (e) => {
    const selected = Array.from(e.target.files).slice(0, 4);
    const files = selected.filter((file) => file.size <= MAX_IMAGE_BYTES);
    if (files.length < selected.length) {
      setError("One or more photos are over 5MB and were not added.");
    } else {
      setError("");
    }
    setImages(files);
    setImagePreviews(files.map((file) => URL.createObjectURL(file)));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess("");
    if (!title.trim()) { setError("Title cannot be empty."); return; }
    if (!category) { setError("Please choose a category."); return; }
    const parsedPrice = Number(price);
    if (!price || !Number.isFinite(parsedPrice) || parsedPrice < 0) {
      setError("A valid price is required.");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("category", category);
    formData.append("condition", condition);
    formData.append("specs", specs);
    formData.append("price", price);
    formData.append("status", status);
    images.forEach((file) => formData.append("images", file));

    setSubmitting(true);
    setError("");
    try {
      const res = editing
        ? await authFetch(`/api/laptops/${editing}`, { method: "PUT", body: formData })
        : await authFetch("/api/laptops", { method: "POST", body: formData });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || "Failed to save gadget");
      }
      setSuccess(editing ? "Gadget updated." : "Gadget created.");
      resetForm();
      fetchLaptops(page);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (laptop) => {
    setEditing(laptop._id);
    setTitle(laptop.title);
    setCategory(laptop.category || DEFAULT_STORE_CATEGORY);
    setCondition(laptop.condition || "");
    setSpecs(laptop.specs || "");
    setPrice(laptop.price != null ? String(laptop.price) : "");
    setStatus(laptop.status || "available");
    setImages([]);
    setImagePreviews([]);
    setSuccess("");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this gadget?")) return;
    try {
      await authFetch(`/api/laptops/${id}`, { method: "DELETE" });
      fetchLaptops(page);
    } catch {
      setError("Error deleting gadget");
    }
  };

  const inputBase =
    "w-full px-4 py-3 rounded-xl border border-[#0f2016]/15 bg-white text-[#0f2016] text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors duration-200";

  return (
    <div className="max-w-3xl flex flex-col gap-6">
      {/* Form */}
      <div className="bg-white rounded-2xl border border-[#0f2016]/8 p-6">
        <h2
          className="text-base font-bold text-[#0f2016] mb-4"
          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
        >
          {editing ? "Edit Gadget" : "New Gadget"}
        </h2>

        {error && (
          <div className="mb-4 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
            {error}
          </div>
        )}
        {success && (
          <div className="mb-4 px-4 py-3 rounded-xl bg-green-50 border border-green-200 text-green-700 text-sm">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} encType="multipart/form-data" className="flex flex-col gap-4">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Gadget name (e.g. Samsung Galaxy S23, Dell Latitude 5420)"
            disabled={submitting}
            className={inputBase}
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Category"
            disabled={submitting}
            className={inputBase}
          >
            <option value="">Choose a category</option>
            {STORE_CATEGORIES.map((name) => (
              <option key={name} value={name}>{name}</option>
            ))}
          </select>
          <div>
            <input
              value={condition}
              onChange={(e) => setCondition(e.target.value)}
              placeholder="Condition (e.g. New, Used, Refurbished)"
              list="condition-options"
              disabled={submitting}
              className={inputBase}
            />
            <datalist id="condition-options">
              <option value="New" />
              <option value="Used" />
              <option value="Refurbished" />
            </datalist>
          </div>
          <div>
            <p className="text-[#0f2016]/50 text-xs mb-1.5">
              Plain text, one per line — e.g. storage, colour, battery, screen size, what&rsquo;s in the box
            </p>
            <textarea
              value={specs}
              onChange={(e) => setSpecs(e.target.value)}
              placeholder="Specs"
              rows={5}
              disabled={submitting}
              className={`${inputBase} resize-y`}
            />
          </div>
          <input
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="Price (ZAR)"
            type="number"
            min="0"
            disabled={submitting}
            className={inputBase}
          />
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            disabled={submitting}
            className={inputBase}
          >
            <option value="available">Available</option>
            <option value="sold">Sold</option>
          </select>
          <div>
            <label className="block text-[#0f2016]/60 text-xs font-semibold mb-1.5">
              Photos (up to 4, max 5MB each, JPEG/PNG/WebP)
            </label>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleImageChange}
              disabled={submitting}
              className="text-sm text-[#0f2016]/70 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-primary/10 file:text-primary file:font-semibold file:text-xs hover:file:bg-primary/20 cursor-pointer"
            />
            <p className="text-[#0f2016]/50 text-xs mt-1.5">
              Uploading new photos replaces all existing photos for this listing.
            </p>
            {imagePreviews.length > 0 && (
              <div className="mt-3 flex gap-2 flex-wrap">
                {imagePreviews.map((src, i) => (
                  <Image
                    key={src}
                    src={src}
                    alt={`Preview ${i + 1}`}
                    width={96}
                    height={72}
                    unoptimized
                    className="w-24 h-18 object-cover rounded-lg border border-[#0f2016]/10"
                  />
                ))}
              </div>
            )}
          </div>
          <div className="flex gap-3">
            <button
              type="submit"
              disabled={submitting}
              className="px-5 py-2.5 rounded-xl bg-linear-to-r from-primary-dark to-primary-light text-white font-bold text-sm hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
            >
              {submitting ? "Saving..." : editing ? "Update" : "Create"}
            </button>
            {editing && (
              <button
                type="button"
                onClick={resetForm}
                disabled={submitting}
                className="px-5 py-2.5 rounded-xl border border-[#0f2016]/20 text-[#0f2016]/70 font-semibold text-sm hover:bg-[#0f2016]/5 transition-colors duration-200 flex items-center gap-2"
              >
                <FaTimes size={12} /> Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* List */}
      <div className="bg-white rounded-2xl border border-[#0f2016]/8 overflow-hidden">
        {loading && <p className="text-[#0f2016]/50 text-sm p-5">Loading gadgets...</p>}
        {!loading && laptops.length === 0 && (
          <p className="text-[#0f2016]/50 text-sm p-5">No gadgets found.</p>
        )}
        {laptops.map((laptop, i) => (
          <div
            key={laptop._id}
            className={`flex items-center gap-4 px-5 py-4 ${i > 0 ? "border-t border-[#0f2016]/6" : ""}`}
          >
            {laptop.images?.[0] && (
              <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-[#0f2016]/5">
                <Image
                  src={resolveUploadUrl(laptop.images[0])}
                  alt={laptop.title}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p
                className="font-semibold text-sm text-[#0f2016] truncate"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                {laptop.title}
              </p>
              <p className="text-xs text-[#0f2016]/60 mt-0.5">
                {laptop.category || DEFAULT_STORE_CATEGORY} · {laptop.condition} · R{laptop.price?.toLocaleString("en-ZA") ?? "—"}
              </p>
            </div>
            <span
              className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                laptop.status === "sold" ? "bg-red-50 text-red-600" : "bg-green-50 text-green-700"
              }`}
            >
              {laptop.status === "sold" ? "Sold" : "Available"}
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(laptop)}
                className="w-8 h-8 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 flex items-center justify-center transition-colors duration-200 border-0 cursor-pointer"
              >
                <FaEdit size={12} />
              </button>
              <button
                onClick={() => handleDelete(laptop._id)}
                className="w-8 h-8 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 flex items-center justify-center transition-colors duration-200 border-0 cursor-pointer"
              >
                <FaTrash size={12} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center gap-3">
          <button
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
            className="px-4 py-2 rounded-xl border border-[#0f2016]/15 text-[#0f2016]/70 text-sm font-semibold hover:bg-[#0f2016]/5 disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-200"
          >
            Prev
          </button>
          <span className="text-[#0f2016]/50 text-sm">
            Page {page} of {totalPages}
          </span>
          <button
            disabled={page >= totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="px-4 py-2 rounded-xl border border-[#0f2016]/15 text-[#0f2016]/70 text-sm font-semibold hover:bg-[#0f2016]/5 disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-200"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
