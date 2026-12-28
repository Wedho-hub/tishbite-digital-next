import { FaRocket, FaBuilding, FaHammer, FaBriefcase, FaUserMd, FaShoppingCart } from "react-icons/fa";

// Home "Who We Help" audience segments.
//
// TODO(Wedho): decide the 3 segments you most want to be known for and
// trim this list to just those — 6 segments dilutes the message. Reordered
// here to lead with the segments your current /projects case studies
// actually back up (SMEs/startups, trades/creatives) rather than retail,
// which none of your shown projects represent yet.
export const WHO_WE_HELP = [
  {
    Icon: FaBuilding,
    label: "Growing SMEs & Startups",
    desc: "Scale your systems, reach new markets, and compete with bigger players digitally.",
  },
  {
    Icon: FaRocket,
    label: "New Entrepreneurs",
    desc: "Launch your idea with a credible brand, website, and digital presence from day one.",
  },
  {
    Icon: FaHammer,
    label: "Trades, Crafts & Creatives",
    desc: "Show your work professionally and get enquiries from clients who value quality.",
  },
  {
    Icon: FaBriefcase,
    label: "Freelancers & Consultants",
    desc: "Build authority, attract better clients, and stop relying on word-of-mouth alone.",
  },
  {
    Icon: FaUserMd,
    label: "Health & Wellness Providers",
    desc: "Connect with clients searching for your treatments, sessions, or products online.",
  },
  {
    Icon: FaShoppingCart,
    label: "Retail & Product Businesses",
    desc: "Drive traffic to your store or online shop and turn browsers into paying customers.",
  },
];
