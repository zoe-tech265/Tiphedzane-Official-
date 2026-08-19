const fs = require('fs');

let content = fs.readFileSync('src/context/ContentContext.tsx', 'utf-8');

const replacement = `
          if (data.success && data.content) {
            const parsed = data.content;
            const rawTeam = parsed?.team || defaultSiteContent.team;
            setContent({
              ...defaultSiteContent,
              ...parsed,
              contact: {
                ...defaultSiteContent.contact,
                ...(parsed?.contact || {})
              },
              hero: {
                ...defaultSiteContent.hero,
                ...(parsed?.hero || {}),
                bgImageUrl: (!parsed?.hero?.bgImageUrl || parsed?.hero?.bgImageUrl?.includes('photo-1488521787991-ed7bbaae773c'))
                  ? 'https://res.cloudinary.com/zv3kqqqa/image/upload/v1785757509/green_ywyjg9.jpg'
                  : parsed.hero.bgImageUrl
              },
              social: {
                ...defaultSiteContent.social,
                ...(parsed?.social || {})
              },
              team: rawTeam,
              news: parsed?.news || defaultSiteContent.news,
              board: parsed?.board || defaultSiteContent.board,
              faqs: parsed?.faqs || defaultSiteContent.faqs,
              getInvolved: {
                ...defaultSiteContent.getInvolved,
                ...(parsed?.getInvolved || {})
              },
              documents: parsed?.documents || defaultSiteContent.documents,
              stories: parsed?.stories || defaultSiteContent.stories,
              sectionOrder: parsed?.sectionOrder || defaultSiteContent.sectionOrder
            });
          }
`;

content = content.replace(/if \(data\.success && data\.content\) \{[\s\S]*?\}\)\);\s*\}/, replacement.trim());

fs.writeFileSync('src/context/ContentContext.tsx', content, 'utf-8');
console.log('Fixed content deep merge in ContentContext.tsx');
