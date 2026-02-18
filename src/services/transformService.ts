export async function transformText(text: string, stylePrompt: string): Promise<string> {
  await new Promise(resolve => setTimeout(resolve, 2000));

  const lowerPrompt = stylePrompt.toLowerCase();

  if (lowerPrompt.includes('formal') || lowerPrompt.includes('professional')) {
    return transformToFormal(text);
  } else if (lowerPrompt.includes('gamer') || lowerPrompt.includes('gaming')) {
    return transformToGamer(text);
  } else if (lowerPrompt.includes('poetic') || lowerPrompt.includes('lyrical')) {
    return transformToPoetic(text);
  } else if (lowerPrompt.includes('ceo') || lowerPrompt.includes('executive')) {
    return transformToCEO(text);
  } else if (lowerPrompt.includes('funny') || lowerPrompt.includes('humor')) {
    return transformToFunny(text);
  } else if (lowerPrompt.includes('casual')) {
    return transformToCasual(text);
  } else if (lowerPrompt.includes('academic') || lowerPrompt.includes('scholarly')) {
    return transformToAcademic(text);
  } else if (lowerPrompt.includes('pirate')) {
    return transformToPirate(text);
  }

  return text;
}

function transformToFormal(text: string): string {
  const formalReplacements: Record<string, string> = {
    'hi': 'Greetings',
    'hello': 'Good day',
    'thanks': 'Thank you',
    'ok': 'Very well',
    'yeah': 'Indeed',
    'nope': 'Negative',
    'gonna': 'going to',
    'wanna': 'want to',
    'can\'t': 'cannot',
    'don\'t': 'do not',
    'won\'t': 'will not',
    'isn\'t': 'is not',
    'aren\'t': 'are not'
  };

  let transformed = text;
  Object.entries(formalReplacements).forEach(([casual, formal]) => {
    const regex = new RegExp(`\\b${casual}\\b`, 'gi');
    transformed = transformed.replace(regex, formal);
  });

  return `In formal consideration of the matter at hand: ${transformed} I trust this addresses the subject matter comprehensively.`;
}

function transformToGamer(text: string): string {
  const gamerPhrases = [
    'GG EZ! 🎮',
    'Let\'s goooo! 🔥',
    'Bruh, no cap,',
    'Yo fam,',
    'Big W right here!'
  ];
  const prefix = gamerPhrases[Math.floor(Math.random() * gamerPhrases.length)];

  return `${prefix} ${text} That's some next-level stuff right there! Absolute legend behavior. Press F to pay respects! 💯🎯`;
}

function transformToPoetic(text: string): string {
  return `Like whispers dancing on the wind's gentle breath,\n${text}\nA tapestry of thoughts, woven with threads of starlight,\nEach word a petal falling in the garden of contemplation.\n\nThus speaks the soul in its quietest voice,\nWhere meaning blooms eternal in the heart's sacred chamber.`;
}

function transformToCEO(text: string): string {
  return `Strategic Initiative: ${text}\n\nThis represents a critical inflection point. We need to leverage our core competencies, drive synergies across verticals, and execute with precision. Bottom line: this moves the needle. Let's circle back offline to align on next steps and key deliverables. Time to scale.`;
}

function transformToFunny(text: string): string {
  const jokes = [
    'Why did the scarecrow win an award? He was outstanding in his field!',
    'I told my wife she was drawing her eyebrows too high. She looked surprised.',
    'Parallel lines have so much in common. It\'s a shame they\'ll never meet.',
  ];
  const joke = jokes[Math.floor(Math.random() * jokes.length)];

  return `Okay, so get this: ${text}\n\nI know, right? It's like ${joke} But seriously though, ${text.toLowerCase()} And that's no joke! Well, maybe a little. 😄`;
}

function transformToCasual(text: string): string {
  return `Hey, so basically ${text.toLowerCase()} You know what I mean? It's pretty chill when you think about it. Anyway, that's just my two cents!`;
}

function transformToAcademic(text: string): string {
  return `Abstract: This paper examines the following proposition: ${text}\n\nMethodology: Through rigorous analysis and systematic evaluation, we have determined that ${text.toLowerCase()}\n\nConclusion: The empirical evidence suggests that this hypothesis warrants further investigation. Additional research is recommended to validate these preliminary findings (Author, 2024).`;
}

function transformToPirate(text: string): string {
  return `Ahoy there, matey! Ye be sayin' that ${text.toLowerCase()}, arr! By Blackbeard's beard, that be the truth of it! Shiver me timbers, I'd stake me last doubloon on it. Now set sail for adventure, ye scurvy dog! Yo ho ho! 🏴‍☠️⚓`;
}
