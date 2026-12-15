import type { AdminFieldConfig, AdminSectionConfig } from './AdminCrudForm'

export const projectCategoryOptions = [
  { label: 'Garments / Apparel ERP', value: 'Garments ERP' },
  { label: 'Merchandising / Order Tracking', value: 'Merchandising' },
  { label: 'Production / Planning', value: 'Production' },
  { label: 'Inventory / Store', value: 'Inventory' },
  { label: 'LMS / E-Learning', value: 'LMS' },
  { label: 'eCommerce', value: 'eCommerce' },
  { label: 'ERP / Business', value: 'ERP' },
  { label: 'Blog / CMS', value: 'Blog' },
  { label: 'Dashboard / Admin', value: 'Dashboard' },
  { label: 'SaaS', value: 'SaaS' },
  { label: 'EdTech / Exams', value: 'EdTech' },
  { label: 'Matrimony Platform', value: 'Matrimony Platform' },
  { label: 'Portfolio', value: 'Portfolio' },
  { label: 'Other', value: 'Other' },
]

export const projectSections: AdminSectionConfig[] = [
  { title: 'Basic Info', description: 'Title, URL slug and the descriptions shown on cards and the detail page.' },
  { title: 'Media', description: 'Upload screenshots and a demo video, or paste links. The first screenshot is used as the cover.' },
  { title: 'Case Study', description: 'What the client needed, what you built and the result — this is what recruiters and clients read.' },
  { title: 'Features & Tech Stack', description: 'Group features by module with ## headings — each heading becomes its own card on the project page.' },
  { title: 'Links', description: 'Leave a URL empty and its button is hidden on the site (e.g. no Code button when there is no public repository).' },
  { title: 'SEO & Hero', description: 'Search-engine title/description, the H1 and the sub-heading at the top of the project page, plus four highlights.' },
  { title: 'About', description: 'The "About" block on the project page.' },
  { title: 'Feature Cards & Benefits', description: 'Cards shown under "Features" and "Benefits".' },
  { title: 'Technical Architecture', description: 'Shown to technical readers: intro, stack, bullets, implementation notes and a disclaimer.' },
  { title: 'Gallery', description: 'Every image needs its own descriptive alt text and a label saying whether it is a real screenshot or an illustration.' },
  { title: 'FAQ & Customization CTA', description: 'FAQ answers are always in the page HTML (good for search). The CTA closes the page.' },
]

export const projectFields: AdminFieldConfig[] = [
  { name: 'title', label: 'Project Title', type: 'text', required: true, placeholder: 'Garments Merchandising & Order Tracking ERP', section: 'Basic Info' },
  { name: 'slug', label: 'Slug', type: 'text', required: true, helpText: 'Auto-filled from title if left empty.', section: 'Basic Info' },
  { name: 'shortDescription', label: 'Short Description', type: 'textarea', rows: 2, placeholder: 'One or two lines shown on project cards.', section: 'Basic Info' },
  { name: 'description', label: 'Full Description', type: 'textarea', required: true, rows: 6, section: 'Basic Info' },

  { name: 'screenshots', label: 'Screenshots', type: 'gallery', helpText: 'Use the arrows to reorder. Tip: use 1600×900 (16:9) screenshots.', section: 'Media' },
  { name: 'image', label: 'Thumbnail (optional)', type: 'image', helpText: 'Only needed if you want a different card image than the first screenshot.', section: 'Media' },
  { name: 'videoUrl', label: 'Demo Video', type: 'video', helpText: 'YouTube (unlisted is fine), Vimeo, Loom, Google Drive or an uploaded MP4.', section: 'Media' },

  { name: 'industry', label: 'Client Industry', type: 'text', placeholder: 'Garments & Apparel Manufacturing', section: 'Case Study' },
  { name: 'role', label: 'My Role', type: 'text', placeholder: 'Full Stack Developer (solo)', section: 'Case Study' },
  { name: 'duration', label: 'Duration', type: 'text', placeholder: '3 months', section: 'Case Study' },
  { name: 'clientProblem', label: 'Client Problem', type: 'textarea', rows: 4, section: 'Case Study' },
  { name: 'solution', label: 'Solution', type: 'textarea', rows: 4, section: 'Case Study' },
  { name: 'results', label: 'Results / Impact', type: 'array', rows: 3, placeholder: 'Order follow-up time reduced by 60%\nReplaced 12 Excel sheets with one dashboard', section: 'Case Study' },

  { name: 'technologies', label: 'Technologies', type: 'array', rows: 3, helpText: 'Example: Laravel, MySQL, Bootstrap', section: 'Features & Tech Stack' },
  {
    name: 'features',
    label: 'Features',
    type: 'array',
    rows: 10,
    section: 'Features & Tech Stack',
    placeholder: '## Merchandising\nBuyer & style management\nOrder tracking with TNA\n\n## Production\nLine-wise daily output\nCutting → Sewing → Finishing tracking',
    helpText: 'One feature per line. Start a line with "## " to make a module heading (e.g. ## Store / Inventory).',
    mergeFrom: [
      { name: 'adminFeatures', heading: 'Admin Features' },
      { name: 'userFeatures', heading: 'User Features' },
    ],
  },

  { name: 'liveDemoUrl', label: 'Live Demo URL (optional)', type: 'url', section: 'Links' },
  { name: 'githubUrl', label: 'Code URL (optional)', type: 'url', helpText: 'Public repository only. Empty = no Code button.', section: 'Links' },
  { name: 'demoOnRequest', label: 'Demo on request', type: 'checkbox', placeholder: 'Visitors request a demo instead of opening a public one', section: 'Links' },
  { name: 'privateRepo', label: 'Private repository', type: 'checkbox', placeholder: 'Never show a Code button for this project', section: 'Links' },

  { name: 'seoTitle', label: 'SEO Meta Title', type: 'text', helpText: 'About 50–60 characters.', section: 'SEO & Hero' },
  { name: 'seoDescription', label: 'SEO Meta Description', type: 'textarea', rows: 3, helpText: 'About 140–160 characters.', section: 'SEO & Hero' },
  { name: 'seoKeywords', label: 'SEO Keywords', type: 'array', rows: 3, section: 'SEO & Hero' },
  { name: 'heroTitle', label: 'H1 (page heading)', type: 'text', helpText: 'Leave empty to use the project title.', section: 'SEO & Hero' },
  { name: 'subtitle', label: 'Subtitle', type: 'textarea', rows: 3, section: 'SEO & Hero' },
  { name: 'highlights', label: 'Highlights (4)', type: 'records', recordKeys: ['title', 'text'], rows: 5, helpText: 'One per line: Title | one-line description', placeholder: 'Real-time dashboards | See output as it happens', section: 'SEO & Hero' },

  { name: 'aboutEyebrow', label: 'About — small label', type: 'text', placeholder: 'About this project', section: 'About' },
  { name: 'aboutHeading', label: 'About — heading', type: 'text', section: 'About' },
  { name: 'aboutParagraphs', label: 'About — paragraphs', type: 'array', rows: 8, helpText: 'One paragraph per line (press Enter between paragraphs).', section: 'About' },

  { name: 'featuresEyebrow', label: 'Features — small label', type: 'text', placeholder: 'Features', section: 'Feature Cards & Benefits' },
  { name: 'featuresHeading', label: 'Features — heading', type: 'text', section: 'Feature Cards & Benefits' },
  { name: 'featureCards', label: 'Feature cards', type: 'records', recordKeys: ['title', 'description'], rows: 8, helpText: 'One per line: Title | description', section: 'Feature Cards & Benefits' },
  { name: 'benefitsHeading', label: 'Benefits — heading', type: 'text', section: 'Feature Cards & Benefits' },
  { name: 'benefits', label: 'Benefits', type: 'records', recordKeys: ['title', 'text'], rows: 6, helpText: 'One per line: Title | description', section: 'Feature Cards & Benefits' },

  { name: 'archIntro', label: 'Architecture — intro', type: 'textarea', rows: 3, section: 'Technical Architecture' },
  { name: 'archStack', label: 'Architecture — tech tags', type: 'array', rows: 3, helpText: 'Comma separated or one per line.', section: 'Technical Architecture' },
  { name: 'archBullets', label: 'Architecture — bullets', type: 'array', rows: 6, section: 'Technical Architecture' },
  { name: 'archNotes', label: 'Architecture — implementation notes', type: 'array', rows: 5, helpText: 'One paragraph per line.', section: 'Technical Architecture' },
  { name: 'archDisclaimer', label: 'Architecture — disclaimer', type: 'textarea', rows: 3, section: 'Technical Architecture' },

  { name: 'imageAlt', label: 'Cover image alt text', type: 'text', helpText: 'Describe what the cover shows. Used on cards, the project page and social previews.', section: 'Gallery' },
  { name: 'gallery', label: 'Gallery images', type: 'records', recordKeys: ['url', 'alt', 'kind'], rows: 8, helpText: 'One image per line: image URL | descriptive alt text | illustration OR screenshot. Upload files in "Media" above and paste their URLs here.', placeholder: 'https://…/dashboard.png | Hourly production dashboard showing target vs actual by line | screenshot', section: 'Gallery' },
  { name: 'galleryNotice', label: 'Gallery notice (optional)', type: 'textarea', rows: 2, helpText: 'Example: "Conceptual illustrations, not real screenshots."', section: 'Gallery' },
  { name: 'videoHeading', label: 'Video heading (optional)', type: 'text', section: 'Gallery' },
  { name: 'videoCaption', label: 'Video caption (optional)', type: 'text', section: 'Gallery' },

  { name: 'faq', label: 'FAQ', type: 'records', recordKeys: ['question', 'answer'], rows: 10, helpText: 'One per line: Question | Answer', section: 'FAQ & Customization CTA' },
  { name: 'ctaHeading', label: 'Customization CTA — heading', type: 'text', section: 'FAQ & Customization CTA' },
  { name: 'ctaText', label: 'Customization CTA — text', type: 'textarea', rows: 3, section: 'FAQ & Customization CTA' },
  { name: 'ctaButton', label: 'Customization CTA — button label', type: 'text', placeholder: 'Request a Custom Quotation', section: 'FAQ & Customization CTA' },

  { name: 'status', label: 'Status', type: 'select', side: true, options: [
    { label: 'Draft', value: 'draft' },
    { label: 'Published', value: 'published' },
    { label: 'Archived', value: 'archived' },
  ] },
  { name: 'category', label: 'Category', type: 'select', side: true, options: projectCategoryOptions },
  { name: 'featured', label: 'Featured Project', type: 'checkbox', placeholder: 'Show on the homepage, Hire page and first on /projects', side: true },
  { name: 'sortOrder', label: 'Sort order', type: 'number', helpText: 'Lower numbers come first (homepage, /projects, Hire page).', side: true },
  { name: 'badges', label: 'Badges', type: 'array', rows: 3, helpText: 'One per line: Featured, Available, In Development, Client Project', side: true },
]

export const serviceFields: AdminFieldConfig[] = [
  { name: 'title', label: 'Service Title', type: 'text', required: true, placeholder: 'Full Stack Web Application Development' },
  { name: 'slug', label: 'Slug', type: 'text', required: true },
  { name: 'description', label: 'Description', type: 'textarea', required: true, rows: 6 },
  { name: 'icon', label: 'Icon Name or URL', type: 'text' },
  { name: 'startingPrice', label: 'Typical price (text)', type: 'text', placeholder: 'Starting from $299', helpText: 'Optional. Leave empty to hide the price.' },
  { name: 'price', label: 'Numeric Price', type: 'number' },
  { name: 'duration', label: 'Typical timeline', type: 'text', placeholder: '7-14 days', helpText: 'Optional.' },
  { name: 'features', label: 'Key features', type: 'array', rows: 6 },
  { name: 'technologies', label: 'Technologies', type: 'array', rows: 2 },
  { name: 'audience', label: 'Who it is for', type: 'textarea', rows: 3 },
  { name: 'problem', label: 'The problem it solves', type: 'textarea', rows: 4 },
  { name: 'process', label: 'Work process', type: 'records', recordKeys: ['title', 'text'], rows: 5, helpText: 'One step per line: Step title | description. Empty = default process.' },
  { name: 'relatedProjects', label: 'Related projects (slugs)', type: 'array', rows: 3, helpText: 'Project slugs, 2–3 of them. Shown as links on the service page.' },
  { name: 'faqs', label: 'FAQs (4–6)', type: 'records', recordKeys: ['question', 'answer'], rows: 8, helpText: 'One per line: Question | Answer' },
  { name: 'ctaText', label: 'Call-to-action text', type: 'textarea', rows: 2 },
  { name: 'seoTitle', label: 'SEO Meta Title', type: 'text' },
  { name: 'seoDescription', label: 'SEO Meta Description', type: 'textarea', rows: 3 },
  { name: 'sortOrder', label: 'Sort order', type: 'number', side: true, helpText: 'Lower numbers come first.' },
  { name: 'published', label: 'Published', type: 'checkbox', placeholder: 'Untick to keep this service as a hidden draft', side: true },
]

export const courseFields: AdminFieldConfig[] = [
  { name: 'title', label: 'Course Title', type: 'text', required: true, placeholder: 'Next.js Full Stack Development' },
  { name: 'slug', label: 'Slug', type: 'text', required: true },
  { name: 'shortDescription', label: 'Short Description', type: 'textarea', rows: 3 },
  { name: 'description', label: 'Description', type: 'textarea', required: true, rows: 6 },
  { name: 'image', label: 'Thumbnail Image', type: 'image' },
  { name: 'screenshots', label: 'Screenshots', type: 'gallery', helpText: 'Shown in the course details gallery.' },
  { name: 'instructor', label: 'Instructor', type: 'text', placeholder: 'Md Shafiqul Islam' },
  { name: 'category', label: 'Category', type: 'select', options: [
    { label: 'Web Design', value: 'Web Design' },
    { label: 'React.js', value: 'React.js' },
    { label: 'Next.js', value: 'Next.js' },
    { label: 'MERN Stack', value: 'MERN Stack' },
    { label: 'Laravel', value: 'Laravel' },
    { label: 'Full Stack Development', value: 'Full Stack Development' },
    { label: 'WordPress', value: 'WordPress' },
    { label: 'Freelancing & Marketplace', value: 'Freelancing & Marketplace' },
  ] },
  { name: 'price', label: 'Price', type: 'number' },
  { name: 'level', label: 'Level', type: 'select', options: [
    { label: 'Beginner', value: 'beginner' },
    { label: 'Intermediate', value: 'intermediate' },
    { label: 'Advanced', value: 'advanced' },
  ] },
  { name: 'duration', label: 'Duration', type: 'text', placeholder: '12 weeks' },
  { name: 'totalLessons', label: 'Total Lessons', type: 'number' },
  { name: 'syllabus', label: 'Syllabus', type: 'array' },
  { name: 'learningOutcomes', label: 'Learning Outcomes', type: 'array' },
  { name: 'requirements', label: 'Requirements', type: 'array' },
  { name: 'isFree', label: 'Free Course', type: 'checkbox', placeholder: 'This course is free' },
  { name: 'certificateEnabled', label: 'Certificate Enabled', type: 'checkbox', placeholder: 'Provide certificate after completion' },
  { name: 'published', label: 'Published', type: 'checkbox', placeholder: 'Show this course publicly' },
]

export const lessonFields: AdminFieldConfig[] = [
  { name: 'courseId', label: 'Course ID', type: 'text', required: true, helpText: 'Paste the MongoDB _id of the related course.' },
  { name: 'title', label: 'Lesson Title', type: 'text', required: true },
  { name: 'slug', label: 'Slug', type: 'text' },
  { name: 'description', label: 'Description', type: 'textarea', rows: 5 },
  { name: 'videoUrl', label: 'Video URL', type: 'url' },
  { name: 'duration', label: 'Duration in Minutes', type: 'number' },
  { name: 'order', label: 'Lesson Order', type: 'number' },
  { name: 'resources', label: 'Resource Links', type: 'array' },
  { name: 'isPreview', label: 'Preview Lesson', type: 'checkbox', placeholder: 'Allow public preview without enrollment' },
  { name: 'isLocked', label: 'Locked Lesson', type: 'checkbox', placeholder: 'Require enrollment to watch this lesson' },
]

export const liveClassFields: AdminFieldConfig[] = [
  { name: 'title', label: 'Live Class Title', type: 'text', required: true },
  { name: 'description', label: 'Description', type: 'textarea', rows: 5 },
  { name: 'courseId', label: 'Course ID', type: 'text', helpText: 'Paste the MongoDB _id of the related course.' },
  { name: 'instructor', label: 'Instructor', type: 'text', placeholder: 'Md Shafiqul Islam' },
  { name: 'scheduledDate', label: 'Scheduled Date & Time', type: 'datetime', required: true },
  { name: 'duration', label: 'Duration in Minutes', type: 'number' },
  { name: 'meetingLink', label: 'Meeting Link', type: 'url' },
  { name: 'capacity', label: 'Capacity', type: 'number' },
  { name: 'status', label: 'Status', type: 'select', options: [
    { label: 'Scheduled', value: 'scheduled' },
    { label: 'Live', value: 'live' },
    { label: 'Ended', value: 'ended' },
    { label: 'Cancelled', value: 'cancelled' },
  ] },
]

export const blogFields: AdminFieldConfig[] = [
  { name: 'title', label: 'Blog Title', type: 'text', required: true, placeholder: 'How to Build a Laravel LMS from Scratch' },
  { name: 'slug', label: 'Slug', type: 'text', required: true, helpText: 'URL-friendly identifier. Auto-fill from title if left empty.' },
  { name: 'category', label: 'Category', type: 'text', placeholder: 'Laravel, Next.js, Tutorial, Case Study…' },
  { name: 'excerpt', label: 'Excerpt / Summary', type: 'textarea', rows: 3, helpText: 'Short description shown on the blog listing page.' },
  { name: 'content', label: 'Content (HTML)', type: 'textarea', required: true, rows: 14, helpText: 'Paste HTML content or write plain text.' },
  { name: 'image', label: 'Featured Image', type: 'image', helpText: 'Optional. If left empty, a gradient placeholder is shown.' },
  { name: 'author', label: 'Author', type: 'text', placeholder: 'Md Shafiqul Islam' },
  { name: 'tags', label: 'Tags', type: 'array', helpText: 'Example: laravel, tutorial, api' },
  { name: 'published', label: 'Published', type: 'checkbox', placeholder: 'Show this blog publicly on the website' },
  { name: 'seoTitle', label: 'SEO Title (optional)', type: 'text', helpText: 'Overrides the page <title> tag for search engines.' },
  { name: 'seoDescription', label: 'SEO Description (optional)', type: 'textarea', rows: 2, helpText: 'Meta description for search engine results. Keep under 160 characters.' },
]

export const testimonialFields: AdminFieldConfig[] = [
  { name: 'name', label: 'Name', type: 'text', required: true },
  { name: 'role', label: 'Role', type: 'text' },
  { name: 'company', label: 'Company', type: 'text' },
  { name: 'image', label: 'Photo', type: 'image' },
  { name: 'content', label: 'Testimonial Content', type: 'textarea', required: true, rows: 5 },
  { name: 'rating', label: 'Rating', type: 'number' },
  { name: 'featured', label: 'Featured Testimonial', type: 'checkbox', placeholder: 'Show on homepage' },
]

export const skillFields: AdminFieldConfig[] = [
  { name: 'name', label: 'Skill Name', type: 'text', required: true, placeholder: 'React.js' },
  { name: 'category', label: 'Category', type: 'select', required: true, options: [
    { label: 'Frontend', value: 'Frontend' },
    { label: 'Backend', value: 'Backend' },
    { label: 'Database', value: 'Database' },
    { label: 'CMS & Tools', value: 'CMS & Tools' },
    { label: 'Other / Additional', value: 'Other / Additional' },
  ] },
  { name: 'level', label: 'Level', type: 'select', options: [
    { label: 'Beginner', value: 'Beginner' },
    { label: 'Intermediate', value: 'Intermediate' },
    { label: 'Advanced', value: 'Advanced' },
    { label: 'Expert', value: 'Expert' },
  ] },
]

export const userFields: AdminFieldConfig[] = [
  { name: 'name', label: 'Full Name', type: 'text', required: true },
  { name: 'email', label: 'Email', type: 'email', required: true },
  { name: 'password', label: 'Password', type: 'text', helpText: 'Required when creating a user. Leave blank while editing to keep current password.' },
  { name: 'role', label: 'Role', type: 'select', required: true, options: [
    { label: 'Admin', value: 'admin' },
    { label: 'Client', value: 'client' },
    { label: 'Student', value: 'student' },
  ] },
  { name: 'isActive', label: 'Active User', type: 'checkbox', placeholder: 'Allow this user to sign in' },
]

export const studentFields: AdminFieldConfig[] = [
  { name: 'name', label: 'Student Name', type: 'text', required: true },
  { name: 'email', label: 'Student Email', type: 'email', required: true },
  { name: 'password', label: 'Password', type: 'text', helpText: 'Required when creating a student. Leave blank while editing to keep current password.' },
  { name: 'isActive', label: 'Active Student', type: 'checkbox', placeholder: 'Allow this student to sign in' },
]

export const certificateFields: AdminFieldConfig[] = [
  { name: 'studentId', label: 'Student ID', type: 'text', helpText: 'Paste the MongoDB _id of the student.' },
  { name: 'courseId', label: 'Course ID', type: 'text', helpText: 'Paste the MongoDB _id of the course.' },
  { name: 'enrollmentId', label: 'Enrollment ID', type: 'text', required: true, helpText: 'Paste the MongoDB _id of the enrollment.' },
  { name: 'studentName', label: 'Student Name', type: 'text', required: true },
  { name: 'courseName', label: 'Course Name', type: 'text', required: true },
  { name: 'instructorName', label: 'Instructor Name', type: 'text', required: true, placeholder: 'Md Shafiqul Islam' },
  { name: 'completionDate', label: 'Completion Date', type: 'date', required: true },
  { name: 'certificateId', label: 'Certificate ID', type: 'text', required: true },
  { name: 'certificateUrl', label: 'Certificate URL', type: 'url' },
]

export const contactMessageFields: AdminFieldConfig[] = [
  { name: 'name', label: 'Name', type: 'text', required: true },
  { name: 'email', label: 'Email', type: 'email' },
  { name: 'phone', label: 'Phone / WhatsApp', type: 'text' },
  { name: 'inquiryType', label: 'Inquiry Type', type: 'select', options: [
    { label: 'Hire Me', value: 'hire_me' },
    { label: 'Project Inquiry', value: 'project_inquiry' },
    { label: 'Course / Training', value: 'course_training' },
    { label: 'Consultation', value: 'consultation' },
    { label: 'Support', value: 'support' },
    { label: 'Other', value: 'other' },
  ] },
  { name: 'serviceNeeded', label: 'Service Needed', type: 'text' },
  { name: 'budget', label: 'Budget Range', type: 'text' },
  { name: 'timeline', label: 'Timeline', type: 'text' },
  { name: 'subject', label: 'Subject', type: 'text', required: true },
  { name: 'message', label: 'Message / Project Details', type: 'textarea', required: true, rows: 6 },
  { name: 'preferredContact', label: 'Preferred Contact', type: 'select', options: [
    { label: 'Email', value: 'email' },
    { label: 'Phone', value: 'phone' },
    { label: 'WhatsApp', value: 'whatsapp' },
  ] },
  { name: 'status', label: 'Status', type: 'select', options: [
    { label: 'New', value: 'new' },
    { label: 'Read', value: 'read' },
    { label: 'Replied', value: 'replied' },
    { label: 'In Progress', value: 'in_progress' },
    { label: 'Converted', value: 'converted' },
    { label: 'Closed', value: 'closed' },
    { label: 'Archived', value: 'archived' },
  ] },
  { name: 'adminNote', label: 'Admin Note (Internal)', type: 'textarea', rows: 3, helpText: 'Visible to admins only. Not shown to the sender.' },
]

export const enrollmentFields: AdminFieldConfig[] = [
  { name: 'studentId', label: 'Student ID', type: 'text', required: true, helpText: 'Paste the MongoDB _id of the student.' },
  { name: 'courseId', label: 'Course ID', type: 'text', required: true, helpText: 'Paste the MongoDB _id of the course.' },
  { name: 'status', label: 'Status', type: 'select', options: [
    { label: 'Active', value: 'active' },
    { label: 'Completed', value: 'completed' },
  ] },
  { name: 'progress', label: 'Progress %', type: 'number' },
  { name: 'certificateIssued', label: 'Certificate Issued', type: 'checkbox', placeholder: 'Certificate has been issued to the student' },
  { name: 'enrolledAt', label: 'Enrolled At', type: 'date' },
  { name: 'completedAt', label: 'Completed At', type: 'date' },
]

export const websiteSettingFields: AdminFieldConfig[] = [
  { name: 'siteName', label: 'Site Name', type: 'text' },
  { name: 'logo', label: 'Logo URL', type: 'text' },
  { name: 'email', label: 'Email', type: 'email' },
  { name: 'phone', label: 'Phone', type: 'text' },
  { name: 'whatsapp', label: 'WhatsApp', type: 'text' },
  { name: 'address', label: 'Address', type: 'textarea', rows: 3 },
  { name: 'github', label: 'GitHub URL', type: 'url' },
  { name: 'linkedin', label: 'LinkedIn URL', type: 'url' },
  { name: 'facebook', label: 'Facebook URL', type: 'url', helpText: 'Leave empty to hide the icon.' },
  { name: 'privacyUrl', label: 'Privacy Policy URL', type: 'text', helpText: 'Footer link. Leave empty to hide it.' },
  { name: 'termsUrl', label: 'Terms of Use URL', type: 'text', helpText: 'Footer link. Leave empty to hide it.' },
  { name: 'pricingMessage', label: 'Pricing message (whole site)', type: 'textarea', rows: 2, helpText: 'One message shown on Services, Contact, Home and project pages. Leave empty to keep each page\'s current wording.' },
  { name: 'seoTitle', label: 'SEO Title', type: 'text' },
  { name: 'seoDescription', label: 'SEO Description', type: 'textarea', rows: 3 },
  { name: 'heroTitle', label: 'Hero Title', type: 'textarea', rows: 3 },
  { name: 'heroSubtitle', label: 'Hero Subtitle', type: 'textarea', rows: 4 },
  { name: 'resumeUrl', label: 'Resume URL', type: 'text' },
  { name: 'maintenanceMode', label: 'Maintenance Mode', type: 'checkbox', placeholder: 'Temporarily show the maintenance overlay' },
]
