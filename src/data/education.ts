export interface Education {
  readonly qualification: string;
  readonly academicFocus: string;
  readonly institution: string;
  readonly location: string;
  readonly startDate: string | null;
  readonly endDate: string;
  readonly expected: boolean;
}

export const education = [
  {
    qualification: "MBA – Business Analytics",
    academicFocus: "Business Analytics",
    institution: "Dr. Moonje Institute of Management",
    location: "Nashik",
    startDate: "July 2025",
    endDate: "May 2027",
    expected: true,
  },
  {
    qualification: "BSc – Computer Science",
    academicFocus: "Computer Science",
    institution: "Bhonsala Military College",
    location: "Nashik",
    startDate: "June 2022",
    endDate: "May 2025",
    expected: false,
  },
  {
    qualification: "Higher Secondary Certificate",
    academicFocus: "Higher Secondary Education",
    institution: "K.T.H.M College",
    location: "Nashik",
    startDate: "June 2020",
    endDate: "April 2022",
    expected: false,
  },
  {
    qualification: "Secondary School Certificate",
    academicFocus: "Secondary Education",
    institution: "Navrachana Vidyalaya",
    location: "Nashik",
    startDate: null,
    endDate: "2020",
    expected: false,
  },
] satisfies readonly Education[];
