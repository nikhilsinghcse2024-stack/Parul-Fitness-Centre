import { siteConfig } from '../config/site';

const MEDICAL_FOOTER =
  `\n\nGentle reminder: This is general wellness education, not medical advice. For PCOS, pregnancy/post-natal care, or injuries, please consult your doctor. Visit ${siteConfig.brand.name} (${siteConfig.contact.addressLine1}) or book a free trial for a personalised session with our female coaches.`;

export function generateFreeStudioReply(rawQuery: string): string {
  const q = rawQuery.toLowerCase().trim();

  // 1. 1-week beginner workout plan
  if (
    q.includes('workout') ||
    q.includes('1-week') ||
    q.includes('1 week') ||
    q.includes('beginner') ||
    q.includes('exercise') ||
    q.includes('routine') ||
    q.includes('plan') && !q.includes('meal') && !q.includes('diet') && !q.includes('membership')
  ) {
    return (
      `**1-Week Beginner Women’s Workout Plan**\n` +
      `Designed for steady energy, joint comfort, and confidence (35–45 mins per session):\n\n` +
      `• **Monday (Full-Body Strength):** 5-min brisk walk warm-up, bodyweight chair squats (3×10), wall or elevated push-ups (3×8), light dumbbell rows (3×10 each side), gentle stretching.\n` +
      `• **Tuesday (Cardio & Steps):** 25-min moderate incline walk or cycling + 10 mins hip and hamstring mobility.\n` +
      `• **Wednesday (Yoga & Core):** Guided Hatha flow, cat-cow spine mobility, glute bridges (3×12), dead-bug core breathing, 5-min pranayama.\n` +
      `• **Thursday (Active Recovery):** Relaxed 20–30 min evening walk + gentle shoulder & neck stretches.\n` +
      `• **Friday (Dance Cardio / Zumba):** 40-min fun rhythm cardio batch to lift mood and build stamina.\n` +
      `• **Saturday (Lower Body & Posture):** Step-ups or reverse lunges (3×8), overhead light dumbbell press (3×10), standing calf raises, cool-down stretch.\n` +
      `• **Sunday (Rest & Hydration):** Light stroll and rest so muscles recover.\n\n` +
      `Start with weights that feel light-to-moderate so your posture stays calm and controlled.` +
      MEDICAL_FOOTER
    );
  }

  // 2. Indian non-vegetarian meal plan
  if (q.includes('non-veg') || q.includes('non veg') || q.includes('chicken') || q.includes('egg') || q.includes('fish')) {
    return (
      `**Simple Indian Non-Vegetarian Fitness Meal Ideas**\n` +
      `Practical home-kitchen meals built around protein, fibre, and steady energy:\n\n` +
      `• **Morning Hydration:** Warm water + 4–5 soaked almonds or a seasonal fruit before tea.\n` +
      `• **Breakfast:** 2 boiled or scrambled eggs with 1–2 multigrain/wheat phulkas or vegetable oats cheela + mint chutney.\n` +
      `• **Mid-Morning:** Coconut water or plain roasted chana / fruit bowl.\n` +
      `• **Lunch:** 1–2 rotis or small portion of rice + grilled/home-style low-oil chicken curry or fish + kachumber salad + 1 small bowl plain dahi.\n` +
      `• **Evening Tea Snack:** Unsweetened chai/coffee with a handful of roasted makhana or 2 egg whites.\n` +
      `• **Dinner (light & early):** Moong dal soup or sautéed vegetables with 120g grilled chicken/paneer and 1 phulka.\n\n` +
      `Aim for 2.5 litres of water across the day and keep dinner 2 hours before sleep.` +
      MEDICAL_FOOTER
    );
  }

  // 3. Indian vegetarian meal plan
  if (
    q.includes('veg') ||
    q.includes('diet') ||
    q.includes('meal') ||
    q.includes('food') ||
    q.includes('nutrition') ||
    q.includes('eat') ||
    q.includes('protein')
  ) {
    return (
      `**Simple Indian Vegetarian Fitness Meal Ideas**\n` +
      `Balanced home meals without giving up regular ghar ka khana:\n\n` +
      `• **Morning Start:** 1 glass plain water + 4–5 soaked almonds & 2 walnuts.\n` +
      `• **Breakfast:** 2 moong dal or besan chillas stuffed with grated paneer + green chutney, OR vegetable poha/dalia with a glass of chaas.\n` +
      `• **Mid-Morning:** 1 seasonal fruit (apple, papaya, guava, or orange).\n` +
      `• **Lunch:** 1–2 wheat/jowar phulkas + 1 bowl thick dal or rajma/chole + seasonal sabzi + cucumber-tomato salad + 1 bowl fresh curd.\n` +
      `• **Evening Snack:** Roasted makhana or boiled chana chaat with lemon & coriander alongside evening tea.\n` +
      `• **Dinner:** Light paneer bhurji or soya-vegetable stir-fry with 1 phulka or vegetable khichdi + dahi.\n\n` +
      `Tip: Fill half your lunch plate with sabzi/salad, a quarter with dal/paneer/curd, and a quarter with roti or rice.` +
      MEDICAL_FOOTER
    );
  }

  // 4. PCOS / hormonal wellness
  if (q.includes('pcos') || q.includes('pcod') || q.includes('period') || q.includes('hormon')) {
    return (
      `**PCOS-Friendly Movement & Routine Notes**\n` +
      `Consistency and calm pacing matter far more than exhausting yourself daily:\n\n` +
      `• **Best Workout Mix:** Combine 2–3 moderate strength training sessions per week with daily brisk walking and 1–2 restorative yoga/pranayama sessions.\n` +
      `• **Why Strength Helps:** Building lean muscle supports healthy insulin sensitivity without spiking fatigue.\n` +
      `• **Plate Balance:** Pair carbs (roti/rice) with protein (dal, paneer, curd, sprouts, eggs) and fibre-rich sabzi to keep energy steady.\n` +
      `• **Sleep & Stress:** Aim for 7–8 hours of sleep and gentle stretching on low-energy cycle days.` +
      MEDICAL_FOOTER
    );
  }

  // 5. Pre / Post-natal
  if (q.includes('pregnan') || q.includes('post') || q.includes('natal') || q.includes('mother') || q.includes('delivery')) {
    return (
      `**Pre & Post-Natal Friendly Studio Care**\n` +
      `We offer calm, low-impact sessions focused on breathing, pelvic-floor awareness, posture relief, and gentle core reconnection.\n\n` +
      `• **Important Safety Step:** Written or verbal clearance from your obstetrician/physician is required before starting.\n` +
      `• **Private Environment:** 100% women-only floor and female coaches so you can move comfortably at an unhurried pace.\n\n` +
      `Call or WhatsApp us on **${siteConfig.contact.phoneDisplay}** to discuss your comfort and timing.` +
      MEDICAL_FOOTER
    );
  }

  // 6. Studio timings, address, location, contact
  if (
    q.includes('time') ||
    q.includes('timing') ||
    q.includes('hour') ||
    q.includes('open') ||
    q.includes('where') ||
    q.includes('address') ||
    q.includes('location') ||
    q.includes('phone') ||
    q.includes('contact') ||
    q.includes('kamla')
  ) {
    return (
      `**${siteConfig.brand.name} — Timings & Kamla Nagar Location**\n\n` +
      `• **Address:** ${siteConfig.contact.addressLine1}, ${siteConfig.contact.addressLine2}\n` +
      `• **Phone / WhatsApp:** ${siteConfig.contact.phoneDisplay}\n` +
      `• **Monday – Saturday:** Morning 6:00 AM – 11:30 AM · Evening 4:00 PM – 8:00 PM\n` +
      `• **Sunday:** 7:00 AM – 10:00 AM\n\n` +
      `All batches are 100% women-only with female trainers on the floor and CCTV-free changing suites.` +
      MEDICAL_FOOTER
    );
  }

  // 7. Membership plans, fees, trial, trainers
  if (
    q.includes('plan') ||
    q.includes('fee') ||
    q.includes('price') ||
    q.includes('cost') ||
    q.includes('join') ||
    q.includes('trial') ||
    q.includes('membership') ||
    q.includes('trainer') ||
    q.includes('coach') ||
    q.includes('women')
  ) {
    const planSummary = siteConfig.plans
      .map((p) => `• **${p.name}** (${p.subtitle}): ${p.features.slice(0, 2).join(' · ')}`)
      .join('\n');

    return (
      `**Memberships, Female Coaches & Free Trial**\n\n` +
      `${planSummary}\n\n` +
      `• **Women-Only Promise:** 100% female members, certified female coaches (${siteConfig.trainers.map((t) => t.name).join(', ')}), and private CCTV-free changing rooms.\n` +
      `• **Free Trial:** Scroll to the **Book Free Trial** section or WhatsApp **${siteConfig.contact.phoneDisplay}** for a complimentary studio tour and introductory session.` +
      MEDICAL_FOOTER
    );
  }

  // 8. Weight loss / fat loss / toning
  if (q.includes('weight') || q.includes('fat') || q.includes('inch') || q.includes('tone') || q.includes('slim')) {
    return (
      `**Sustainable Fat Loss & Toning Approach**\n` +
      `Lasting inch loss comes from combining strength, movement, and nourishing Indian meals—not crash diets:\n\n` +
      `• **3× Strength / Functional Sessions:** Preserves lean tone and boosts daily metabolism.\n` +
      `• **2× Cardio or Zumba Sessions:** Supports calorie burn and heart stamina.\n` +
      `• **Daily Movement:** Aim for 7,000–8,000 steps alongside balanced home meals and 2.5L water.\n` +
      `• **Track Trends:** Pair our free BMI & Calorie Guide on the left with a complimentary coach check-in in Kamla Nagar.` +
      MEDICAL_FOOTER
    );
  }

  // Default helpful studio overview response
  return (
    `**Welcome to ${siteConfig.brand.name}’s Wellness Guide**\n` +
    `I can help you right away with:\n\n` +
    `• A **1-week beginner workout plan** (ask: *"1-week beginner workout plan"*)\n` +
    `• **Indian vegetarian or non-vegetarian meal ideas** (ask: *"veg meal plan"* or *"non-veg meal plan"*)\n` +
    `• **PCOS-friendly or pre/post-natal movement tips** (ask: *"PCOS workout tips"*)\n` +
    `• **Kamla Nagar studio timings, address & trial bookings** (Mon–Sat 6:00–11:30 AM & 4:00–8:00 PM; Sun 7:00–10:00 AM)\n\n` +
    `Tap any quick question above or type what goal you are focusing on!` +
    MEDICAL_FOOTER
  );
}
