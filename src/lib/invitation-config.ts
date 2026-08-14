import type {
  ActivityId,
  ActivityOption,
  ActivityPreferenceConfig,
  Step,
} from "@/src/types/invitation";

export const ACTIVITIES: ActivityOption[] = [
  { id: "cafe", emoji: "☕", label: "کافه" },
  { id: "restaurant", emoji: "🍕", label: "رستوران" },
  { id: "cinema", emoji: "🎬", label: "سینما" },
  { id: "park", emoji: "🌳", label: "پارک" },
  { id: "bowling", emoji: "🎳", label: "بولینگ" },
  { id: "arcade", emoji: "🎮", label: "گیم‌سنتر" },
  { id: "cool", emoji: "🍦", label: "یه جای باحال و متفاوت" },
];

export const ACTIVITY_PREFERENCES: Record<
  ActivityId,
  ActivityPreferenceConfig
> = {
  cafe: {
    question: "خب، چی دوست داری بخوری؟ ☕🍰",
    options: [
      { id: "coffee", emoji: "☕", label: "قهوه" },
      { id: "tea", emoji: "🍵", label: "چای" },
      { id: "cake", emoji: "🍰", label: "کیک" },
      { id: "cool-drink", emoji: "🧋", label: "یه چیز خفن و خنک" },
      { id: "you-pick", emoji: "🤷", label: "تو انتخاب کن" },
    ],
  },
  restaurant: {
    question: "چه غذایی بیشتر می‌چسبه؟ 🍕",
    options: [
      { id: "pizza", emoji: "🍕", label: "پیتزا" },
      { id: "burger", emoji: "🍔", label: "برگر" },
      { id: "pasta", emoji: "🍝", label: "پاستا" },
      { id: "persian", emoji: "🍗", label: "غذای ایرانی" },
      { id: "you-pick", emoji: "🤷", label: "فرقی نداره، تو انتخاب کن" },
    ],
  },
  cinema: {
    question: "چه فیلمی ببینیم؟ 🎬",
    options: [
      { id: "comedy", emoji: "😂", label: "کمدی" },
      { id: "horror", emoji: "👻", label: "ترسناک" },
      { id: "romance", emoji: "❤️", label: "عاشقانه" },
      { id: "action", emoji: "🔥", label: "اکشن" },
      { id: "you-pick", emoji: "🤷", label: "تو انتخاب کن" },
    ],
  },
  park: {
    question: "پارک‌گردی چجوری باشه؟ 🌳",
    options: [
      { id: "walk", emoji: "🚶", label: "قدم زدن" },
      { id: "ice-cream", emoji: "🍦", label: "بستنی" },
      { id: "picnic", emoji: "🧺", label: "یه دورهمی کوچیک" },
      { id: "you-pick", emoji: "🤷", label: "هرچی تو بگی" },
    ],
  },
  bowling: {
    question: "بولینگ چجوری باشه؟ 🎳",
    options: [
      { id: "competitive", emoji: "🏆", label: "رقابتی و جدی" },
      { id: "fun", emoji: "😄", label: "فقط برای فان" },
      { id: "snacks", emoji: "🍿", label: "با میان‌وعده" },
      { id: "you-pick", emoji: "🤷", label: "تو انتخاب کن" },
    ],
  },
  arcade: {
    question: "چی بازی کنیم؟ 🎮",
    options: [
      { id: "arcade", emoji: "👾", label: "بازی‌های آرکید" },
      { id: "vr", emoji: "🥽", label: "VR" },
      { id: "billiard", emoji: "🎱", label: "بیلیارد" },
      { id: "you-pick", emoji: "🤷", label: "تو انتخاب کن" },
    ],
  },
  cool: {
    question: "چه جور جایی دوست داری؟ 🍦",
    options: [
      { id: "dessert", emoji: "🧁", label: "کافه دسر" },
      { id: "street-food", emoji: "🌮", label: "فست‌فود خیابونی" },
      { id: "rooftop", emoji: "🌆", label: "پشت‌بوم یا تراس" },
      { id: "you-pick", emoji: "🤷", label: "تو انتخاب کن" },
    ],
  },
};

export const TIME_OPTIONS = [
  { id: "17", label: "۵ عصر" },
  { id: "18", label: "۶ عصر" },
  { id: "19", label: "۷ عصر" },
  { id: "20", label: "۸ شب" },
  { id: "custom", label: "یه ساعت دیگه" },
];

export const LOCATION_SUGGESTIONS = [
  { id: "metro-cafe", label: "کافه نزدیک مترو" },
  { id: "mall", label: "مرکز خرید" },
  { id: "park-mellat", label: "پارک ملت" },
  { id: "vanak", label: "میدان ونک" },
  { id: "custom", label: "یه جای دیگه" },
];

export const PROGRESS_STEPS: Step[] = [
  "activity",
  "preference",
  "date",
  "time",
  "location",
  "summary",
];

export function getNextFriday(): Date {
  const today = new Date();
  const day = today.getDay();
  const daysUntilFriday = (5 - day + 7) % 7 || 7;
  const friday = new Date(today);
  friday.setDate(today.getDate() + daysUntilFriday);
  return friday;
}

export function formatPersianDate(date: Date): string {
  return new Intl.DateTimeFormat("fa-IR", {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(date);
}

export function formatPersianShortDate(date: Date): string {
  return new Intl.DateTimeFormat("fa-IR", {
    month: "long",
    day: "numeric",
  }).format(date);
}
