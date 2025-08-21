# StudyBridge - Student Mentorship Portfolio

A comprehensive React portfolio website for a startup that connects aspiring international students with current students abroad for mentorship and guidance.

## 🌟 Features

- **Modern Design**: Clean, professional, and student-friendly design
- **Responsive**: Fully responsive design that works on all devices
- **Interactive**: Smooth animations and hover effects using Framer Motion
- **Comprehensive**: All sections needed for a complete startup portfolio

## 🚀 Sections Included

### 1. **Hero Section**
- Compelling tagline and value proposition
- Clear call-to-action buttons
- Statistics showcase
- Professional background imagery

### 2. **About Us**
- Vision and mission statements
- Problem statement and solution
- Company values and approach

### 3. **How It Works**
- 4-step process explanation
- Visual step indicators
- Clear process flow

### 4. **Features/Value Proposition**
- 9 key features with icons
- Comparison with traditional agencies
- Benefit highlights

### 5. **Testimonials**
- Real student success stories
- Rating systems
- University and country indicators

### 6. **Mentor Profiles**
- Sample mentor showcases
- Search and filter functionality
- Detailed mentor information

### 7. **Team Section**
- Founder profiles with backgrounds
- Advisor information
- Company values

### 8. **FAQ Section**
- Comprehensive Q&A
- Expandable accordion interface
- Additional resources

### 9. **Contact Section**
- Contact form with validation
- Multiple contact methods
- Social media links
- Support hours

### 10. **Footer**
- Complete site navigation
- Newsletter signup
- Legal links
- Company statistics

## 🛠️ Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and development server
- **Framer Motion** - Smooth animations and transitions
- **Lucide React** - Beautiful, customizable icons
- **React Router DOM** - Client-side routing
- **CSS Custom Properties** - Modern CSS with variables
- **Responsive Design** - Mobile-first approach

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd student-mentor-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 🎨 Design System

### Color Palette
- **Primary Blue**: #667eea
- **Primary Purple**: #764ba2
- **Gradient**: Linear gradient from blue to purple
- **Text Primary**: #1a1a1a
- **Text Secondary**: #666
- **Background**: #ffffff, #f8fafc

### Typography
- **Font Family**: Inter, system fonts
- **Responsive scaling**: From mobile to desktop
- **Weight hierarchy**: 400, 500, 600, 700, 800

### Spacing System
- **CSS Custom Properties**: Consistent spacing scale
- **Grid System**: CSS Grid for layouts
- **Responsive**: Breakpoints at 768px and 1024px

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1023px
- **Desktop**: ≥ 1024px

## 🔧 Customization

### Updating Content
- **Hero Section**: Edit `src/components/Hero.jsx`
- **About Content**: Modify `src/components/About.jsx`
- **Team Members**: Update `src/components/Team.jsx`
- **FAQs**: Edit questions in `src/components/FAQ.jsx`

### Styling
- **Global Styles**: `src/index.css`
- **Component Styles**: `src/styles/components.css`
- **Section Styles**: `src/styles/sections.css`
- **Contact/Footer**: `src/styles/contact-footer.css`

### Images
- Replace placeholder images in components with actual photos
- Recommended sizes:
  - Hero: 1000x600px
  - Team photos: 300x300px
  - Testimonial photos: 150x150px

## 🌐 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload dist/ folder to Netlify
```

### Manual Deployment
```bash
npm run build
# Deploy dist/ folder to your hosting provider
```

## 📊 Performance Features

- **Optimized Images**: Responsive images with proper sizing
- **Code Splitting**: Lazy loading for better performance
- **CSS Optimization**: Minimal CSS with custom properties
- **SEO Ready**: Semantic HTML structure

## 🎯 SEO Considerations

- Semantic HTML structure
- Proper heading hierarchy
- Alt text for images
- Meta descriptions (add to index.html)
- Open Graph tags (add to index.html)

## 🔍 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 📄 License

This project is created for StudyBridge startup. All rights reserved.

## 🤝 Contributing

This is a custom portfolio project. For modifications or updates, please contact the development team.

## 📞 Support

For technical support or questions about this portfolio:
- Email: dev@studybridge.com
- Documentation: This README file
- Issue tracking: Internal team communication

---

## 🎉 Getting Started Quickly

1. **Run the project**:
   ```bash
   npm install && npm run dev
   ```

2. **View in browser**: http://localhost:5173

3. **Start customizing**: Edit components in `src/components/`

4. **Deploy**: Build and deploy to your preferred hosting platform

The portfolio is fully functional and ready for production use!