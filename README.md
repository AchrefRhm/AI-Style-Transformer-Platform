# AI Style Transformer

Transform your text with AI-powered personality styles. Convert any text into formal business language, epic gamer speak, poetic verses, CEO-style directives, and more!

![AI Style Transformer](https://images.pexels.com/photos/4974920/pexels-photo-4974920.jpeg?auto=compress&cs=tinysrgb&w=1200)

## Features

### Core Functionality
- **Multiple Style Presets**: Choose from 8+ pre-configured personality styles
  - Formal - Professional business writing
  - Gamer - Epic gaming lingo and energy
  - Poetic - Lyrical and artistic language
  - CEO - Direct and strategic executive style
  - Funny - Humorous and entertaining
  - Casual - Relaxed conversational tone
  - Academic - Scholarly and analytical
  - Pirate - Swashbuckling adventure speak

### Advanced Features
- **Split-Screen Comparison**: View original and transformed text side-by-side
- **Live Transformation**: Real-time text transformation with loading states
- **Transformation History**: Automatically saves all transformations (for authenticated users)
- **Favorites System**: Mark favorite presets and transformations
- **Character & Word Count**: Track text metrics in real-time
- **Copy to Clipboard**: One-click copy for both original and transformed text
- **Responsive Design**: Beautiful UI that works on all devices
- **Smooth Animations**: Polished transitions and micro-interactions

### Technical Features
- **Supabase Integration**: Database-backed with Row Level Security
- **TypeScript**: Fully typed for better development experience
- **React Hooks**: Modern React patterns with custom hooks
- **Tailwind CSS**: Utility-first styling with custom animations
- **Lucide Icons**: Beautiful, consistent iconography

## Demo

The application includes a simulated AI transformation engine for demonstration purposes. For production use, you can integrate with real AI APIs like:
- OpenAI GPT-4
- Anthropic Claude
- Google Gemini
- Cohere
- Or any other LLM API

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS 3 with custom animations
- **Database**: Supabase (PostgreSQL)
- **Icons**: Lucide React
- **Deployment**: Ready for Vercel, Netlify, or any static host

## Prerequisites

Before you begin, ensure you have:
- Node.js 18+ installed
- A Supabase account (free tier works great)
- Git for version control

## Getting Started

### 1. Clone the Repository

\`\`\`bash
git clone https://github.com/yourusername/ai-style-transformer.git
cd ai-style-transformer
\`\`\`

### 2. Install Dependencies

\`\`\`bash
npm install
\`\`\`

### 3. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Copy your project URL and anon key
3. Update the \`.env\` file:

\`\`\`env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
\`\`\`

4. Run the database migrations:
   - Go to your Supabase Dashboard
   - Navigate to SQL Editor
   - The migration has already been applied automatically
   - Verify tables exist: \`style_presets\` and \`transformation_history\`

### 4. Run the Development Server

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 5. Build for Production

\`\`\`bash
npm run build
npm run preview
\`\`\`

## Project Structure

\`\`\`
ai-style-transformer/
├── src/
│   ├── components/          # React components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── StyleSelector.tsx
│   │   ├── TextEditor.tsx
│   │   ├── TransformedOutput.tsx
│   │   ├── ComparisonView.tsx
│   │   ├── TransformButton.tsx
│   │   └── HistorySidebar.tsx
│   ├── hooks/              # Custom React hooks
│   │   ├── useStylePresets.ts
│   │   └── useTransformations.ts
│   ├── lib/                # Library configurations
│   │   └── supabase.ts
│   ├── services/           # Business logic
│   │   └── transformService.ts
│   ├── types/              # TypeScript definitions
│   │   └── database.ts
│   ├── App.tsx             # Main application component
│   ├── main.tsx            # Application entry point
│   └── index.css           # Global styles and animations
├── public/                 # Static assets
├── .env                    # Environment variables
├── package.json           # Dependencies
├── tailwind.config.js     # Tailwind configuration
├── tsconfig.json          # TypeScript configuration
└── vite.config.ts         # Vite configuration
\`\`\`

## Database Schema

### style_presets Table
Stores style transformation presets (default system styles + user custom styles).

| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| name | text | Display name |
| description | text | Style description |
| prompt_template | text | AI prompt template |
| icon | text | Icon identifier |
| color | text | Theme color |
| is_default | boolean | System default flag |
| user_id | uuid | Owner (null for defaults) |
| is_favorite | boolean | Favorite flag |
| created_at | timestamptz | Creation timestamp |
| updated_at | timestamptz | Update timestamp |

### transformation_history Table
Maintains history of all text transformations.

| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| user_id | uuid | User who transformed |
| original_text | text | Input text |
| transformed_text | text | Output text |
| style_name | text | Style used |
| preset_id | uuid | Reference to preset |
| is_favorite | boolean | Favorite flag |
| created_at | timestamptz | Timestamp |

## Integrating Real AI

To integrate with real AI APIs, modify \`src/services/transformService.ts\`:

### OpenAI Example

\`\`\`typescript
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true
});

export async function transformText(text: string, stylePrompt: string): Promise<string> {
  const response = await openai.chat.completions.create({
    model: 'gpt-4',
    messages: [
      { role: 'system', content: stylePrompt },
      { role: 'user', content: text }
    ],
    temperature: 0.7,
    max_tokens: 500
  });

  return response.choices[0]?.message?.content || text;
}
\`\`\`

### Anthropic Claude Example

\`\`\`typescript
import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: import.meta.env.VITE_ANTHROPIC_API_KEY,
});

export async function transformText(text: string, stylePrompt: string): Promise<string> {
  const message = await anthropic.messages.create({
    model: 'claude-3-sonnet-20240229',
    max_tokens: 1024,
    messages: [
      {
        role: 'user',
        content: \`\${stylePrompt}\\n\\n\${text}\`
      }
    ],
  });

  return message.content[0].text;
}
\`\`\`

## Customization

### Adding New Style Presets

You can add new styles directly in your Supabase database:

\`\`\`sql
INSERT INTO style_presets (name, description, prompt_template, icon, color, is_default)
VALUES (
  'Shakespearean',
  'Speak like the Bard himself',
  'Rewrite the following text in Shakespearean English with thee, thou, and dramatic flair:',
  'scroll',
  '#8b5cf6',
  true
);
\`\`\`

### Customizing Colors

Edit \`tailwind.config.js\` to add your brand colors:

\`\`\`javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f9ff',
          // ... add your colors
        }
      }
    }
  }
}
\`\`\`

### Customizing Animations

Edit \`src/index.css\` to modify or add animations:

\`\`\`css
@keyframes your-animation {
  from { transform: scale(0.95); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}
\`\`\`

## Deployment

### Deploy to Vercel

\`\`\`bash
npm install -g vercel
vercel
\`\`\`

### Deploy to Netlify

\`\`\`bash
npm run build
# Upload the dist/ folder to Netlify
\`\`\`

### Environment Variables

Remember to set environment variables in your deployment platform:
- \`VITE_SUPABASE_URL\`
- \`VITE_SUPABASE_ANON_KEY\`

## Features Roadmap

- [ ] User authentication for personal presets
- [ ] Custom style preset creation UI
- [ ] Export transformations to PDF/Word
- [ ] Batch transformation mode
- [ ] Chrome extension
- [ ] API endpoint for programmatic access
- [ ] Real-time collaboration
- [ ] Translation support
- [ ] Voice input/output
- [ ] Mobile app (React Native)

## Performance Optimization

- **Code Splitting**: Routes and heavy components are lazy-loaded
- **Memoization**: Expensive computations are cached
- **Optimistic Updates**: UI updates before server confirmation
- **Database Indexes**: Queries are optimized with proper indexes
- **Image Optimization**: Stock photos are linked, not embedded

## Security

- **Row Level Security**: All database tables use RLS policies
- **Type Safety**: TypeScript prevents runtime type errors
- **Input Validation**: User inputs are validated and sanitized
- **Environment Variables**: Sensitive data in environment variables only
- **HTTPS Only**: All production deployments should use HTTPS

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (\`git checkout -b feature/amazing-feature\`)
3. Commit your changes (\`git commit -m 'Add amazing feature'\`)
4. Push to the branch (\`git push origin feature/amazing-feature\`)
5. Open a Pull Request

### Development Guidelines

- Use TypeScript for all new code
- Follow existing code style and patterns
- Add comments for complex logic
- Test on multiple devices/browsers
- Update documentation as needed

## Troubleshooting

### Supabase Connection Issues

If you see "Failed to fetch presets":
1. Verify your Supabase URL and key in \`.env\`
2. Check that migrations have been applied
3. Verify RLS policies are enabled
4. Check browser console for detailed errors

### Build Errors

If you encounter build errors:
1. Delete \`node_modules\` and \`package-lock.json\`
2. Run \`npm install\` again
3. Clear Vite cache: \`rm -rf .vite\`
4. Try \`npm run build\` again

### Transformation Not Working

If transformations fail:
1. Check browser console for errors
2. Verify the transformation service is working
3. Test with simple text first
4. Check network tab for API calls (if using real AI)

## License

MIT License - see [LICENSE](LICENSE) file for details.

Copyright (c) 2024 Achref Rhouma

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

## Credits

**Created by [Achref Rhouma](https://github.com/achrefrhouma)**

- Design & Development
- UI/UX Implementation
- Database Architecture
- Full-Stack Integration

### Technologies Used

- React + TypeScript
- Supabase
- Tailwind CSS
- Vite
- Lucide Icons

### Special Thanks

- Stock photos from [Pexels](https://pexels.com)
- Icons from [Lucide](https://lucide.dev)
- Inspiration from modern AI tools

## Support

If you find this project helpful, please:
- ⭐ Star the repository
- 🐛 Report bugs via GitHub Issues
- 💡 Suggest features via GitHub Discussions
- 🔗 Share with others who might find it useful

## Contact

**Achref Rhouma**
- GitHub: [@achrefrhouma](https://github.com/achrefrhouma)
- LinkedIn: [achrefrhouma](https://linkedin.com/in/achrefrhouma)

---

Made with ❤️ by Achref Rhouma
