export interface GeneralContent {
  logo: string;
  heroTagline: string;
  enrolIntro: string;
}

export interface Notice {
  title: string;
  /** Optional line shown under the title. */
  date?: string;
  body: string;
}

export interface NoticeboardContent {
  principalPhoto: string;
  principalName: string;
  quote: string;
  quoteAttribution: string;
  notices: Notice[];
}

export interface ClassGroup {
  title: string;
  lessonDuration: string;
  schedule: string[];
}

export interface ClassesContent {
  photo: string;
  /** Description of the photo, read aloud to visitors using a screen reader. */
  photoAlt: string;
  intro: string;
  groupLessons: string;
  individualLessons: string;
  termLabel: string;
  termDates: string;
  features: string[];
  groups: ClassGroup[];
}

export interface HolidayContent {
  photo: string;
  /** Description of the photo, read aloud to visitors using a screen reader. */
  photoAlt: string;
  intro: string;
  intensiveIntro: string;
  intensiveDetails: string[];
  mockExams: string;
}

export interface ResultEntry {
  name: string;
  result: string;
}

export interface ResultCategory {
  heading: string;
  entries: ResultEntry[];
}

export interface ResultsContent {
  subheading: string;
  categories: ResultCategory[];
}

/**
 * The address again, split into parts. Only search engines read this — it feeds
 * the structured data that lets Google show the school as a local business.
 */
export interface PostalAddress {
  street: string;
  locality: string;
  region: string;
  postcode: string;
  /** Two-letter country code, e.g. "AU". */
  country: string;
}

export interface ContactContent {
  buildingPhoto: string;
  mapUrl: string;
  address: string[];
  postal: PostalAddress;
  mobile: string[];
  wechat: string[];
  email: string;
}
