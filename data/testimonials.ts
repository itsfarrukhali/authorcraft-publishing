export interface Testimonial {
    id: number;
    name: string;
    role: string;
    bookTitle: string;
    genre: string;
    rating: number;
    quote: string;
    avatar: string;
}

export const testimonials: Testimonial[] = [
    {
        id: 1,
        name: "Sarah Mitchell",
        role: "First-Time Author",
        bookTitle: "Whispers in the Wind",
        genre: "Romance",
        rating: 5,
        quote: "AuthorCraft transformed my rough idea into a bestselling romance novel. Their ghostwriting team captured my voice perfectly — better than I ever imagined. My book hit #1 in its category on Amazon within two weeks of launch!",
        avatar: "SM",
    },
    {
        id: 2,
        name: "Dr. James Carroll",
        role: "Business Consultant",
        bookTitle: "The Leadership Paradox",
        genre: "Business",
        rating: 5,
        quote: "I had 20 years of expertise but no time to write. AuthorCraft's ghostwriting and editing team turned my knowledge into a polished business book that's become a cornerstone of my consulting practice. Pure professionalism.",
        avatar: "JC",
    },
    {
        id: 3,
        name: "Maria Rodriguez",
        role: "Memoir Author",
        bookTitle: "Crossing the Desert",
        genre: "Memoir",
        rating: 5,
        quote: "Telling my immigration story was deeply personal. The team at AuthorCraft handled every detail with sensitivity and skill. My memoir has touched thousands of lives. I couldn't have done it alone.",
        avatar: "MR",
    },
    {
        id: 4,
        name: "David Chen",
        role: "Thriller Author",
        bookTitle: "Shadow Protocol",
        genre: "Thriller",
        rating: 5,
        quote: "The cover design team is extraordinary. They delivered three stunning concepts and the one we chose has readers doing double-takes. It's everything I wanted — dark, intense, and impossible to ignore.",
        avatar: "DC",
    },
    {
        id: 5,
        name: "Amanda Foster",
        role: "Self-Help Author",
        bookTitle: "Rise & Reclaim",
        genre: "Self-Help",
        rating: 5,
        quote: "From editing to formatting to launch marketing — AuthorCraft handled everything. My book launched to 500 reviews in the first month. Their marketing team is a genuine game changer.",
        avatar: "AF",
    },
    {
        id: 6,
        name: "Robert Okafor",
        role: "Fantasy Author",
        bookTitle: "The Iron Throne Chronicles",
        genre: "Fantasy",
        rating: 5,
        quote: "I've worked with three publishers and AuthorCraft is in a league of their own. My fantasy series now has over 10,000 readers and counting. The editing and marketing support was exceptional.",
        avatar: "RO",
    },
    {
        id: 7,
        name: "Jennifer Walsh",
        role: "Children's Book Author",
        bookTitle: "Mango the Brave Little Fox",
        genre: "Children's",
        rating: 5,
        quote: "Working with AuthorCraft on my children's book illustration and formatting was an absolute delight. They brought my character to life beautifully. Parents and kids both love it!",
        avatar: "JW",
    },
    {
        id: 8,
        name: "Mark Stevenson",
        role: "True Crime Author",
        bookTitle: "The Cold Case Files",
        genre: "True Crime",
        rating: 5,
        quote: "The ghostwriting team researched, structured, and wrote with journalistic precision. Every fact checked, every chapter gripping. This is exactly what I needed to break into publishing.",
        avatar: "MS",
    },
];
