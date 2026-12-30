import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const contentFile = path.join(__dirname, 'data', 'content.json');

// Ensure data directory exists
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const contentData = [
  {
    day_number: 1,
    date: 'January 01, 2027',
    heading: 'Welcome to Amutha Wellness Sanctuary',
    content: `- What is Amutha Wellness Sanctuary?
- Health, Heart, Mind and Soul.
- A holistic approach to well-being.
- Begin your wellness journey with us.`,
    caption: 'Welcome to Amutha Wellness Sanctuary! Discover a holistic approach to well-being that focuses on Health, Heart, Mind and Soul. Begin your journey towards greater awareness, balance and wellness.',
    hashtags: '#AmuthaWellness #WellnessJourney #HolisticWellness #HealthHeartMindSoul #WellnessAwareness',
    poster_prompt: 'Create a premium square 1:1 Instagram wellness introduction poster. Show a peaceful natural wellness sanctuary with soft morning sunlight, greenery and a calm meditation-inspired atmosphere. Use the light lavender, sage green, soft white and gold brand palette. Include elegant space for the heading, four content points, logo and contact details. Keep the design minimal and professional.'
  },
  {
    day_number: 2,
    date: 'January 02, 2027',
    heading: 'What is Wellness?',
    content: `- Understand the meaning of wellness.
- Physical wellness.
- Mental wellness.
- Emotional and spiritual well-being.`,
    caption: 'Wellness is more than just physical health. It includes nurturing your body, mind, emotions and inner well-being. Discover the importance of a balanced approach to everyday living.',
    hashtags: '#WhatIsWellness #AmuthaWellness #PhysicalWellness #MentalWellness #EmotionalWellness',
    poster_prompt: 'Create a square 1:1 educational wellness poster. Show a peaceful human lifestyle scene representing physical, mental, emotional and spiritual wellness. Use four subtle visual sections with a clean layout. Light lavender and sage green background with gold accents. Keep enough space for the heading and four points.'
  },
  {
    day_number: 3,
    date: 'January 03, 2027',
    heading: 'Why is Wellness Important?',
    content: `- Encourages a healthy lifestyle.
- Helps us understand everyday stress.
- Builds self-awareness.
- Encourages balanced living.`,
    caption: 'Taking care of your well-being is important at every stage of life. Small positive practices can help build awareness and encourage a more balanced lifestyle.',
    hashtags: '#WellnessMatters #HealthyLifestyle #InnerBalance #SelfAwareness #AmuthaWellness',
    poster_prompt: 'Create a premium square wellness awareness poster showing a person enjoying a peaceful, balanced daily routine in a natural environment. Include soft sunlight, greenery and a calm atmosphere. Use sage green, soft white and gold accents.'
  },
  {
    day_number: 4,
    date: 'January 04, 2027',
    heading: 'What is Holistic Wellness?',
    content: `- Focuses on the whole person.
- Understands the body and mind connection.
- Gives importance to emotional well-being.
- Encourages balanced living.`,
    caption: 'Holistic wellness looks at the whole person rather than just one aspect of health. It brings attention to physical, mental, emotional and inner well-being.',
    hashtags: '#HolisticWellness #MindBodyConnection #BalancedLiving #AmuthaWellness',
    poster_prompt: 'Create a square 1:1 holistic wellness poster. Show a peaceful human silhouette surrounded by subtle natural elements representing body, mind and emotions. Use elegant lavender, sage green and soft gold tones. Keep the composition minimal.'
  },
  {
    day_number: 5,
    date: 'January 05, 2027',
    heading: 'What is Healing?',
    content: `- Understand the meaning of healing.
- Explore different wellness practices.
- Learn about the mind-body connection.
- Discover relaxation and self-awareness.`,
    caption: 'What does healing really mean? Explore different wellness practices that encourage relaxation, self-awareness and personal well-being.',
    hashtags: '#WhatIsHealing #HealingAwareness #WellnessPractices #AmuthaWellness',
    poster_prompt: 'Create a premium square poster showing a peaceful wellness setting with soft natural light, a person relaxing and gentle botanical details. The visual should communicate healing awareness and relaxation without suggesting medical treatment or guaranteed results.'
  },
  {
    day_number: 6,
    date: 'January 06, 2027',
    heading: 'Different Types of Healing',
    content: `- Energy Healing Practices.
- Meditation.
- Breathing Practices.
- Crystal Practices.`,
    caption: 'There are different approaches to wellness and relaxation. Discover meditation, breathing, energy awareness and crystal practices.',
    hashtags: '#HealingPractices #EnergyHealing #Meditation #CrystalPractices #AmuthaWellness',
    poster_prompt: 'Create a square educational poster featuring four visually distinct wellness concepts: meditation, breathing awareness, energy practices and crystals. Use four clean visual sections with realistic imagery. Apply a premium lavender, sage green and gold colour palette.'
  },
  {
    day_number: 7,
    date: 'January 07, 2027',
    heading: 'What Makes Amutha Different?',
    content: `- A holistic approach to wellness.
- Meditation and breathing practices.
- Energy healing practices.
- Personal and workplace wellness programmes.`,
    caption: 'At Amutha Wellness Sanctuary, wellness is explored through different practices focusing on personal awareness, relaxation and workplace well-being.',
    hashtags: '#AmuthaWellnessSanctuary #WellnessProgrammes #Meditation #CorporateWellness',
    poster_prompt: 'Create a premium brand introduction poster showing a beautiful wellness sanctuary with a calm environment, greenery and a meditation space. Keep a clear area for the Amutha brand identity, four service highlights and contact information.'
  },
  {
    day_number: 8,
    date: 'January 08, 2027',
    heading: 'Understanding Stress',
    content: `- What is stress?
- Common causes of stress.
- How stress can affect everyday life.
- Importance of stress management.`,
    caption: 'Stress is common in modern life. Understanding its causes and learning healthy ways to manage everyday challenges can support overall well-being.',
    hashtags: '#StressAwareness #StressManagement #MentalWellness #AmuthaWellness',
    poster_prompt: 'Create a square 1:1 awareness poster showing a person sitting at a desk looking thoughtful, with a transition into a peaceful natural environment. Communicate stress awareness and relaxation. Use soft lavender and sage green.'
  },
  {
    day_number: 9,
    date: 'January 09, 2027',
    heading: 'How to Manage Stress Naturally',
    content: `- Practise deep breathing.
- Explore meditation.
- Make time for relaxation.
- Develop positive daily habits.`,
    caption: 'Creating moments of relaxation can make a difference in everyday life. Explore breathing, meditation and mindful habits as part of your wellness routine.',
    hashtags: '#ManageStress #DeepBreathing #MeditationPractice #Relaxation #AmuthaWellness',
    poster_prompt: 'Create a square wellness poster featuring a person practising calm breathing near a window with natural sunlight and greenery. Add subtle airflow visual elements. Use lavender, sage green and gold accents.'
  },
  {
    day_number: 10,
    date: 'January 10, 2027',
    heading: 'Understanding Anxiety',
    content: `- What is anxiety?
- Understanding common triggers.
- The mind-body connection.
- Importance of relaxation and appropriate support.`,
    caption: 'Understanding emotions is important for overall well-being. Learn about anxiety, emotional awareness and the importance of seeking appropriate support when needed.',
    hashtags: '#AnxietyAwareness #EmotionalWellness #Mindfulness #AmuthaWellness',
    poster_prompt: 'Create a sensitive and peaceful square awareness poster showing a person sitting calmly in a quiet, supportive environment. Use soft lighting, natural details and gentle lavender tones. Avoid alarming or dramatic imagery.'
  },
  {
    day_number: 11,
    date: 'January 11, 2027',
    heading: 'Importance of Good Sleep',
    content: `- Why sleep matters.
- Common sleep disturbances.
- Relaxation before bedtime.
- Creating a healthy sleep routine.`,
    caption: 'A healthy sleep routine supports overall well-being. Give yourself time to relax and create a comfortable bedtime routine.',
    hashtags: '#SleepWellness #HealthySleep #Relaxation #WellnessAwareness',
    poster_prompt: 'Create a square wellness poster showing a peaceful bedroom with soft evening lighting, comfortable bedding and a calm atmosphere. Use lavender, soft white and muted sage green.'
  },
  {
    day_number: 12,
    date: 'January 12, 2027',
    heading: 'Understanding Emotional Wellness',
    content: `- Recognise your emotions.
- Understand everyday feelings.
- Develop self-awareness.
- Encourage emotional balance.`,
    caption: 'Emotional wellness begins with understanding and recognising your feelings. Make space for self-awareness and healthy emotional habits.',
    hashtags: '#EmotionalWellness #SelfAwareness #EmotionalBalance #AmuthaWellness',
    poster_prompt: 'Create a square wellness awareness poster showing a person sitting peacefully in a natural setting, with subtle abstract shapes representing emotions. Keep the visual elegant and minimal.'
  },
  {
    day_number: 13,
    date: 'January 13, 2027',
    heading: 'Understanding Body Pain',
    content: `- Common causes of body discomfort.
- Importance of body awareness.
- Gentle relaxation practices.
- Know when to seek medical guidance.`,
    caption: 'Understanding body discomfort is an important step towards taking care of yourself. Appropriate medical assessment and supportive wellness practices both matter.',
    hashtags: '#BodyAwareness #PhysicalWellness #HealthyLiving #AmuthaWellness',
    poster_prompt: 'Create a square educational wellness poster showing a person gently stretching in a comfortable environment. Use a clean, professional layout with soft natural colours. Avoid medical claims or dramatic pain imagery.'
  },
  {
    day_number: 14,
    date: 'January 14, 2027',
    heading: 'Knee Pain and Wellness',
    content: `- Understanding knee discomfort.
- Importance of medical assessment.
- Gentle movement and relaxation.
- Complementary wellness support.`,
    caption: 'Knee discomfort can have different causes. Understanding the condition and getting appropriate medical guidance is important. Complementary wellness practices may support relaxation but do not replace medical treatment.',
    hashtags: '#KneeWellness #JointHealthAwareness #PhysicalWellness #AmuthaWellness',
    poster_prompt: 'Create a square educational wellness poster showing an adult walking comfortably in a natural park. Include a subtle knee-joint awareness illustration in a clean educational style. Avoid cure claims, treatment promises or medical guarantees.'
  },
  {
    day_number: 15,
    date: 'January 15, 2027',
    heading: 'What is Energy Healing?',
    content: `- Introduction to energy healing concepts.
- Energy awareness.
- Relaxation practices.
- Mind-body connection.`,
    caption: 'Explore the concept of energy healing and discover how energy-based wellness practices are approached at Amutha Wellness Sanctuary.',
    hashtags: '#EnergyHealing #EnergyAwareness #HealingPractices #AmuthaWellness',
    poster_prompt: 'Create a square spiritual wellness poster showing a peaceful person meditating with subtle golden light effects around the background. Keep the imagery elegant and symbolic, not medical or scientific-looking.'
  },
  {
    day_number: 16,
    date: 'January 16, 2027',
    heading: 'Benefits of Meditation',
    content: `- Encourages self-awareness.
- Provides time for relaxation.
- Helps us manage everyday stress.
- Encourages mental calmness.`,
    caption: 'Meditation gives us an opportunity to pause, observe and become aware of the present moment. Start exploring meditation as part of your daily wellness routine.',
    hashtags: '#Meditation #MeditationPractice #MindfulLiving #InnerPeace #AmuthaWellness',
    poster_prompt: 'Create a square premium meditation poster showing a person meditating in a peaceful natural environment during sunrise. Use soft lavender, sage green and warm gold lighting.'
  },
  {
    day_number: 17,
    date: 'January 17, 2027',
    heading: 'What is Mindfulness?',
    content: `- Living in the present moment.
- Observing thoughts.
- Understanding emotions.
- Practising everyday awareness.`,
    caption: 'Mindfulness is about paying attention to the present moment. Discover how awareness can become part of everyday life.',
    hashtags: '#Mindfulness #PresentMoment #SelfAwareness #MindfulLiving',
    poster_prompt: 'Create a square mindfulness poster showing a person quietly enjoying nature and observing the surroundings. Use realistic photography style, soft daylight and minimal typography space.'
  },
  {
    day_number: 18,
    date: 'January 18, 2027',
    heading: 'Importance of Breathing',
    content: `- Understand breathing patterns.
- Explore deep breathing awareness.
- Relaxation through breathing.
- Simple daily breathing practices.`,
    caption: 'Breathing is something we do every day, but how often do we pay attention to it? Discover simple breathing awareness practices.',
    hashtags: '#BreathingAwareness #DeepBreathing #RelaxationPractice #AmuthaWellness',
    poster_prompt: 'Create a square poster showing a close side view of a person practising calm breathing near a window. Add subtle airflow lines and natural sunlight. Use lavender, sage green and gold.'
  },
  {
    day_number: 19,
    date: 'January 19, 2027',
    heading: 'What are Chakras?',
    content: `- Introduction to chakras.
- Seven main energy centres in traditional chakra systems.
- Traditional chakra concepts.
- Chakra meditation.`,
    caption: 'Discover the traditional concept of seven chakras and explore chakra meditation as a spiritual and personal reflection practice.',
    hashtags: '#Chakras #ChakraMeditation #EnergyAwareness #SpiritualWellness',
    poster_prompt: 'Create a square educational spiritual wellness poster showing a seated meditation silhouette with seven subtle coloured chakra points. Keep the design elegant, balanced and informative.'
  },
  {
    day_number: 20,
    date: 'January 20, 2027',
    heading: 'What is Aura?',
    content: `- Understanding the traditional concept of Aura.
- Aura awareness.
- Exploring energy practices.
- Personal reflection.`,
    caption: 'Explore the traditional concept of Aura and learn about different perspectives associated with energy awareness and personal reflection.',
    hashtags: '#AuraAwareness #EnergyPractices #PersonalReflection #AmuthaWellness',
    poster_prompt: 'Create a square spiritual wellness poster showing a peaceful human silhouette with subtle soft light layers around the figure. Use a sophisticated lavender and gold visual style. Present the aura as a traditional spiritual concept.'
  },
  {
    day_number: 21,
    date: 'January 21, 2027',
    heading: 'Healing with Crystals',
    content: `- Introduction to crystal practices.
- Crystal awareness.
- Crystal meditation.
- Personal reflection.`,
    caption: 'Discover the beauty of crystal practices. Explore crystal awareness, traditional crystal meditation and personal reflection.',
    hashtags: '#CrystalHealing #CrystalPractices #CrystalMeditation #AmuthaWellness',
    poster_prompt: 'Create a premium square crystal wellness poster featuring elegant rose quartz, amethyst and clear quartz crystals arranged on a soft natural surface. Use lavender, white and gold accents.'
  },
  {
    day_number: 22,
    date: 'January 22, 2027',
    heading: 'Crystal Wellness Experiences',
    content: `- Crystal Facial.
- Crystal Hair Care.
- Crystal Body Care.
- Discover new crystal-inspired experiences.`,
    caption: 'Discover new crystal-inspired wellness experiences at Amutha Wellness Sanctuary, including crystal facial, hair care and body care practices.',
    hashtags: '#CrystalFacial #CrystalHairCare #CrystalBodyCare #AmuthaWellness',
    poster_prompt: 'Create a premium square promotional poster with three clearly separated visual cards:\n\n1. Crystal Facial – rose quartz facial roller.\n2. Crystal Hair Care – crystal comb.\n3. Crystal Body Care – crystals arranged on a towel in a spa setting.\n\nUse realistic product and wellness photography, soft lavender and gold accents. Keep the layout clean and professional.'
  },
  {
    day_number: 23,
    date: 'January 23, 2027',
    heading: 'What is Corporate Wellness?',
    content: `- Understanding workplace wellness.
- Employee stress awareness.
- Meditation at work.
- Building a healthy workplace environment.`,
    caption: 'A healthy workplace includes more than professional development. Workplace wellness programmes introduce opportunities for relaxation, awareness and well-being.',
    hashtags: '#CorporateWellness #WorkplaceWellness #EmployeeWellbeing #AmuthaWellness',
    poster_prompt: 'Create a square professional corporate wellness poster showing employees participating in a peaceful guided wellness or meditation session in a modern office environment. Use clean corporate styling with subtle wellness elements.'
  },
  {
    day_number: 24,
    date: 'January 24, 2027',
    heading: 'Benefits of Corporate Wellness',
    content: `- Improved employee well-being.
- Better work-life balance.
- Enhanced productivity.
- Positive workplace culture.`,
    caption: 'Corporate wellness programmes can contribute to a healthier workplace environment, supporting employee well-being and work-life balance.',
    hashtags: '#CorporateWellness #EmployeeWellbeing #WorkLifeBalance #AmuthaWellness',
    poster_prompt: 'Create a square corporate wellness poster showing a balanced office environment with employees looking relaxed and engaged. Use professional styling with soft lavender and sage green accents.'
  },
  {
    day_number: 25,
    date: 'January 25, 2027',
    heading: 'Workplace Meditation',
    content: `- Short meditation breaks.
- Stress reduction at work.
- Improved focus and clarity.
- Team wellness activities.`,
    caption: 'Integrating short meditation breaks into the workplace can support stress reduction and improve focus for employees.',
    hashtags: '#WorkplaceMeditation #CorporateWellness #StressReduction #AmuthaWellness',
    poster_prompt: 'Create a square poster showing a modern office meeting room where employees are participating in a guided meditation session. Use soft lighting and a calm, professional atmosphere.'
  },
  {
    day_number: 26,
    date: 'January 26, 2027',
    heading: 'Personal Wellness Programmes',
    content: `- One-on-one wellness sessions.
- Personalised wellness plans.
- Energy healing sessions.
- Meditation guidance.`,
    caption: 'Personal wellness programmes offer individualised attention to support your unique wellness journey and personal growth.',
    hashtags: '#PersonalWellness #WellnessProgrammes #EnergyHealing #AmuthaWellness',
    poster_prompt: 'Create a premium poster showing a peaceful one-on-one wellness session in a serene environment. Use soft natural lighting and elegant wellness sanctuary imagery.'
  },
  {
    day_number: 27,
    date: 'January 27, 2027',
    heading: 'Group Wellness Sessions',
    content: `- Group meditation.
- Shared wellness experiences.
- Community connection.
- Collective relaxation.`,
    caption: 'Group wellness sessions create opportunities for shared experiences and community connection in a supportive environment.',
    hashtags: '#GroupWellness #CommunityWellness #GroupMeditation #AmuthaWellness',
    poster_prompt: 'Create a square poster showing a group of people participating in a peaceful group meditation or wellness session in a natural setting. Use warm, inviting lighting.'
  },
  {
    day_number: 28,
    date: 'January 28, 2027',
    heading: 'Creating a Daily Wellness Routine',
    content: `- Morning wellness practices.
- Midday relaxation breaks.
- Evening wind-down rituals.
- Consistency and balance.`,
    caption: 'Building a daily wellness routine with morning practices, relaxation breaks and evening rituals can support overall well-being and balance.',
    hashtags: '#DailyWellness #WellnessRoutine #MorningRituals #AmuthaWellness',
    poster_prompt: 'Create a square poster showing a peaceful day timeline from morning to evening with wellness activities. Use soft, natural colours and a clean layout.'
  },
  {
    day_number: 29,
    date: 'January 29, 2027',
    heading: 'Wellness for Beginners',
    content: `- Start with simple practices.
- Listen to your body.
- Be patient with yourself.
- Build gradually over time.`,
    caption: 'Beginning your wellness journey is about starting small, being patient with yourself and building practices gradually over time.',
    hashtags: '#WellnessForBeginners #StartSmall #WellnessJourney #AmuthaWellness',
    poster_prompt: 'Create a welcoming square poster showing a person beginning a simple wellness practice like gentle stretching or meditation. Use soft, encouraging colours and minimal design.'
  },
  {
    day_number: 30,
    date: 'January 30, 2027',
    heading: 'Your Wellness Journey',
    content: `- Reflect on your progress.
- Celebrate small wins.
- Adjust your practices.
- Continue growing.`,
    caption: 'Your wellness journey is unique to you. Take time to reflect, celebrate progress and continue growing in your practice.',
    hashtags: '#WellnessJourney #PersonalGrowth #SelfReflection #AmuthaWellness',
    poster_prompt: 'Create an inspiring square poster showing a person on a peaceful wellness journey in nature. Use soft golden light and an uplifting, serene atmosphere.'
  },
  {
    day_number: 31,
    date: 'January 31, 2027',
    heading: 'Continuing Your Wellness Path',
    content: `- Wellness is a lifelong journey.
- Stay consistent with practices.
- Explore new wellness areas.
- Connect with the wellness community.`,
    caption: 'Wellness is not a destination but a continuous journey. Stay consistent, explore new practices and connect with others on similar paths.',
    hashtags: '#WellnessJourney #LifelongWellness #WellnessCommunity #AmuthaWellness',
    poster_prompt: 'Create a beautiful square poster showing a peaceful path in nature with soft light ahead, symbolising the continuing wellness journey. Use elegant lavender, sage green and gold tones.'
  }
];

// Add id and timestamps to each item
const contentWithIds = contentData.map((item, index) => ({
  id: index + 1,
  ...item,
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString()
}));

// Write to JSON file
fs.writeFileSync(contentFile, JSON.stringify(contentWithIds, null, 2));

console.log('Database seeded with 31 days of content');
