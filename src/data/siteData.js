import heroGym from "../assets/photos/hero-gym.jpg";
import groupTraining from "../assets/photos/group-training.jpg";
import performancePhoto from "../assets/photos/performance.jpg";
import trainerArjun from "../assets/photos/trainer-arjun.jpg";
import trainerNaina from "../assets/photos/trainer-naina.jpg";
import trainerKabir from "../assets/photos/trainer-kabir.jpg";

export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Trainers", href: "/trainers" },
  { label: "Pricing", href: "/pricing" },
  { label: "Diet & Meal Plans", href: "/nutrition" },
];

export const stats = [
  { value: "4.9/5", label: "member satisfaction" },
  { value: "850+", label: "active monthly members" },
  { value: "12", label: "elite coaches on floor" },
  { value: "6am - 11pm", label: "built for city schedules" },
];

export const services = [
  {
    id: "01",
    icon: "strength",
    title: "Strength & Body Recomposition",
    copy:
      "Structured training blocks for fat loss, lean muscle, and visible physique upgrades without guesswork.",
  },
  {
    id: "02",
    icon: "pulse",
    title: "Functional Conditioning",
    copy:
      "High-energy sessions designed for stamina, agility, and everyday athleticism with scalable intensity.",
  },
  {
    id: "03",
    icon: "meal",
    title: "Nutrition Coaching",
    copy:
      "Indian-friendly meal planning, macro tracking, and habit coaching that fits workdays, family meals, and travel.",
  },
  {
    id: "04",
    icon: "spark",
    title: "Transformation Programs",
    copy:
      "12-week signature journeys combining workouts, recovery, and accountability for wedding prep, confidence, and performance.",
  },
];

export const serviceFeatures = [
  {
    title: "Signature Transform",
    copy:
      "A start-to-finish transformation track with body scans, progressive training, weekly check-ins, and nutrition accountability.",
    image: heroGym,
    bullets: ["3 sessions per week", "InBody tracking", "WhatsApp coach support"],
  },
  {
    title: "Small Group Energy",
    copy:
      "Coach-led classes that feel social but still stay personal, with limited class sizes and measurable progress.",
    image: groupTraining,
    bullets: ["Strength circuits", "HIIT and mobility", "Morning and evening batches"],
  },
  {
    title: "Athlete Performance",
    copy:
      "Power, speed, and recovery programming for runners, cricketers, and ambitious members who want more than generic fitness.",
    image: performancePhoto,
    bullets: ["Sprint mechanics", "Explosive strength", "Recovery protocols"],
  },
];

export const trainers = [
  {
    name: "Arjun Mehta",
    role: "Head Strength Coach",
    specialty: "Muscle gain, posture correction, athletic strength",
    image: trainerArjun,
    copy:
      "Arjun blends precise lifting technique with a calm coaching style that helps beginners feel confident and advanced members stay challenged.",
  },
  {
    name: "Naina Kapoor",
    role: "Transformation Specialist",
    specialty: "Fat loss, lifestyle coaching, wedding prep",
    image: trainerNaina,
    copy:
      "Naina builds plans around Indian routines, long commutes, and realistic meal choices so progress can survive real life.",
  },
  {
    name: "Kabir Sethi",
    role: "Mobility & Conditioning Coach",
    specialty: "Endurance, mobility, injury-aware training",
    image: trainerKabir,
    copy:
      "Kabir focuses on sustainable performance, helping members move better, recover smarter, and stay consistent across busy weeks.",
  },
];

export const testimonials = [
  {
    quote:
      "The space feels premium, the coaching feels personal, and the progress finally feels measurable.",
    name: "Rhea S.",
    detail: "Product manager, Bengaluru",
  },
  {
    quote:
      "I joined for fat loss and stayed for the energy. Every session feels intentional instead of random.",
    name: "Vikram A.",
    detail: "Founder, Mumbai",
  },
  {
    quote:
      "Their nutrition guidance actually worked with home food, office lunches, and late meetings.",
    name: "Shreya K.",
    detail: "Consultant, Gurgaon",
  },
];

export const pricingPlans = [
  {
    name: "Core",
    price: "Rs. 2,999",
    period: "/month",
    highlight: false,
    copy: "For members who want floor access, classes, and a strong routine.",
    features: ["Unlimited gym access", "2 group classes weekly", "Starter assessment"],
  },
  {
    name: "Elevate",
    price: "Rs. 5,999",
    period: "/month",
    highlight: true,
    copy: "Our most popular plan for visible transformation with coaching.",
    features: ["Unlimited access", "3 coached sessions weekly", "Nutrition guidance", "Progress reviews"],
  },
  {
    name: "Peak",
    price: "Rs. 9,499",
    period: "/month",
    highlight: false,
    copy: "For members who want premium accountability and full-program support.",
    features: ["1-on-1 coaching", "Custom meal plan", "Priority scheduling", "Recovery consultation"],
  },
];

export const mealHighlights = [
  {
    title: "Everyday Indian Meals",
    copy: "Macros built around dal, rice, paneer, roti, eggs, curd, idli, poha, and practical swaps.",
  },
  {
    title: "Office-Friendly Planning",
    copy: "Portable snack systems, restaurant guidance, and no-drama plans for meetings, travel, and late workdays.",
  },
  {
    title: "Goal-Specific Coaching",
    copy: "Cutting, lean bulk, diabetes-aware habits, and vegetarian or high-protein meal structures.",
  },
];

export const sampleMeals = [
  {
    time: "7:30 AM",
    meal: "Masala oats with egg whites or tofu bhurji",
    note: "High-protein start with slow-release carbs.",
  },
  {
    time: "1:00 PM",
    meal: "Dal, grilled paneer or chicken, rice, salad",
    note: "Balanced lunch designed for steady energy and fullness.",
  },
  {
    time: "5:00 PM",
    meal: "Fruit, whey or chaas, roasted makhana",
    note: "A light pre-workout bridge that works for Indian evenings.",
  },
  {
    time: "8:30 PM",
    meal: "Roti, sabzi, curd, and a lean protein side",
    note: "Simple dinners that fit home cooking without overcomplication.",
  },
];

export const pricingFaq = [
  {
    question: "Can I freeze my membership while travelling?",
    answer:
      "Yes. Members can pause plans for approved travel windows so long-term consistency feels easier, not harder.",
  },
  {
    question: "Do you offer couple or corporate plans?",
    answer:
      "Yes. Custom pricing is available for couples, apartment communities, and local company wellness programs.",
  },
  {
    question: "Is nutrition included in every plan?",
    answer:
      "Basic guidance is included with Elevate and Peak, while fully customized meal planning is reserved for Peak.",
  },
];
