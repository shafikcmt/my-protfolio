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
  { label: 'Portfolio', value: 'Portfolio' },
  { label: 'Other', value: 'Other' },
]

export const projectSections: AdminSectionConfig[] = [
  { title: 'Basic Info', description: 'Title, URL slug and the descriptions shown on cards and the detail page.' },
  { title: 'Media', description: 'Upload screenshots and a demo video, or paste links. The first screenshot is used as the cover.' },
  { title: 'Case Study', description: 'What the client needed, what you built and the result — this is what recruiters and clients read.' },
  { title: 'Features & Tech Stack', description: 'Group features by module with ## headings — each heading becomes its own card on the project page.' },
  { title: 'Links' },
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

  { name: 'liveDemoUrl', label: 'Live Demo URL', type: 'url', section: 'Links' },
  { name: 'githubUrl', label: 'GitHub URL', type: 'url', section: 'Links' },

  { name: 'status', label: 'Status', type: 'select', side: true, options: [
    { label: 'Draft', value: 'draft' },
    { label: 'Published', value: 'published' },
    { label: 'Archived', value: 'archived' },
  ] },
  { name: 'category', label: 'Category', type: 'select', side: true, options: projectCategoryOptions },
  { name: 'featured', label: 'Featured Project', type: 'checkbox', placeholder: 'Show this project as featured', side: true },
]

export const serviceFields: AdminFieldConfig[] = [
  { name: 'title', label: 'Service Title', type: 'text', required: true, placeholder: 'Full Stack Web Application Development' },
  { name: 'slug', label: 'Slug', type: 'text', required: true },
  { name: 'description', label: 'Description', type: 'textarea', required: true, rows: 6 },
  { name: 'icon', label: 'Icon Name or URL', type: 'text' },
  { name: 'startingPrice', label: 'Starting Price Text', type: 'text', placeholder: 'Starting from $299' },
  { name: 'price', label: 'Numeric Price', type: 'number' },
  { name: 'duration', label: 'Estimated Duration', type: 'text', placeholder: '7-14 days' },
  { name: 'features', label: 'Service Features', type: 'array' },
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
