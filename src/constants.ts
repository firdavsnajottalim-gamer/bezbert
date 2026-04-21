import { Topic } from './types';

export const TESTIMONIALS = [
  {
    id: '1',
    name: 'Jasurbek Shokirov',
    avatar: 'https://picsum.photos/seed/user1/100/100',
    rating: 5,
    comment: 'Iroda ustoz juda tajribali va darsni tushunarli o\'tadilar. Bolam bir oyda natija ko\'rsatdi!',
    date: '1 hafta oldin'
  },
  {
    id: '2',
    name: 'Madina Ahrorova',
    avatar: 'https://picsum.photos/seed/user2/100/100',
    rating: 5,
    comment: 'Darslar juda qiziqarli o\'tadi, ayniqsa o\'yinli metodlar bolalarga juda yoqmoqda.',
    date: '2 hafta oldin'
  },
  {
    id: '3',
    name: 'Sardorbek Olimov',
    avatar: 'https://picsum.photos/seed/user3/100/100',
    rating: 5,
    comment: 'Eng yaxshi ustoz! Ingliz tilini noldan o\'rganish uchun juda qulay muhit yaratilgan.',
    date: '3 hafta oldin'
  },
  {
    id: '4',
    name: 'Gulnoza To\'rayeva',
    avatar: 'https://picsum.photos/seed/user4/100/100',
    rating: 5,
    comment: 'Iroda opa bilan IELTSga tayyorlandim va 7.5 oldim. Rahmat katta!',
    date: '1 oy oldin'
  }
];

export const TOPICS: Topic[] = [
  {
    id: 'greetings',
    title: 'Greetings',
    icon: 'Hand',
    games: [
      {
        id: 'greet_match',
        name: 'Greeting Match',
        description: 'Match the English greeting with its meaning.',
        type: 'match',
        content: {
          items: [
            { id: '1', left: 'Hello', right: 'Salom' },
            { id: '2', left: 'Good morning', right: 'Xayrli tong' },
            { id: '3', left: 'Goodbye', right: 'Xayr' },
            { id: '4', left: 'How are you?', right: 'Qalaysiz?' },
          ]
        }
      },
      {
        id: 'greet_scramble',
        name: 'Word Scramble',
        description: 'Unscramble the greeting words.',
        type: 'scramble',
        content: {
          words: ['HELLO', 'WELCOME', 'MORNING', 'FRIEND']
        }
      }
    ]
  },
  {
    id: 'animals',
    title: 'Animals',
    icon: 'Dog',
    games: [
      {
        id: 'anim_quiz',
        name: 'Animal Quiz',
        description: 'Guess the animal from the hint.',
        type: 'quiz',
        content: {
          questions: [
            { text: 'It says "Woof"', options: ['Dog', 'Cat', 'Lion'], answer: 'Dog' },
            { text: 'The king of jungle', options: ['Bird', 'Tiger', 'Lion'], answer: 'Lion' },
          ]
        }
      },
      {
        id: 'anim_match',
        name: 'Sound Match',
        description: 'Match animals to their sounds.',
        type: 'match',
        content: {
          items: [
            { id: '1', left: 'Cat', right: 'Meow' },
            { id: '2', left: 'Cow', right: 'Moo' },
            { id: '3', left: 'Duck', right: 'Quack' },
          ]
        }
      }
    ]
  },
  {
    id: 'colors',
    title: 'Colors',
    icon: 'Palette',
    games: [
      {
        id: 'color_match',
        name: 'Color Spectrum',
        description: 'Connect the color names.',
        type: 'match',
        content: {
          items: [
            { id: '1', left: 'Red', right: 'Qizil' },
            { id: '2', left: 'Blue', right: 'Ko\'k' },
            { id: '3', left: 'Green', right: 'Yashil' },
          ]
        }
      },
      {
        id: 'color_quiz',
        name: 'Mix It Up',
        description: 'What color do you get?',
        type: 'quiz',
        content: {
          questions: [
            { text: 'Red + Blue = ?', options: ['Purple', 'Orange', 'Green'], answer: 'Purple' },
            { text: 'Yellow + Blue = ?', options: ['Green', 'Black', 'Red'], answer: 'Green' },
          ]
        }
      }
    ]
  },
  {
    id: 'numbers',
    title: 'Numbers',
    icon: 'Hash',
    games: [
      {
        id: 'num_scramble',
        name: 'Number Spell',
        description: 'Unscramble the number names.',
        type: 'scramble',
        content: {
          words: ['EIGHT', 'THREE', 'SEVEN', 'TWELVE']
        }
      },
      {
        id: 'num_quiz',
        name: 'Quick Math',
        description: 'Solve the simple English math.',
        type: 'quiz',
        content: {
          questions: [
            { text: 'Five + Two = ?', options: ['Seven', 'Nine', 'Six'], answer: 'Seven' },
            { text: 'Ten - Three = ?', options: ['Seven', 'Five', 'Eight'], answer: 'Seven' },
          ]
        }
      }
    ]
  },
  {
    id: 'family',
    title: 'Family',
    icon: 'Users',
    games: [
      {
        id: 'fam_match',
        name: 'Family Tree',
        description: 'Connect the family members.',
        type: 'match',
        content: {
          items: [
            { id: '1', left: 'Father', right: 'Ota' },
            { id: '2', left: 'Mother', right: 'Ona' },
            { id: '3', left: 'Sister', right: 'Opa/Singil' },
          ]
        }
      },
      {
        id: 'fam_quiz',
        name: 'Who is Who?',
        description: 'Identify the relation.',
        type: 'quiz',
        content: {
          questions: [
            { text: 'Your father\'s brother is your...', options: ['Uncle', 'Cousin', 'Grandpa'], answer: 'Uncle' },
            { text: 'Your mother\'s mother is your...', options: ['Grandma', 'Aunt', 'Sister'], answer: 'Grandma' },
          ]
        }
      }
    ]
  },
  {
    id: 'food',
    title: 'Food',
    icon: 'Utensils',
    games: [
      {
        id: 'food_match',
        name: 'Delicious Match',
        description: 'Match meals.',
        type: 'match',
        content: {
          items: [
            { id: '1', left: 'Apple', right: 'Olma' },
            { id: '2', left: 'Bread', right: 'Non' },
            { id: '3', left: 'Milk', right: 'Sut' },
          ]
        }
      },
      {
        id: 'food_scramble',
        name: 'Yummy Scramble',
        description: 'Order the food words.',
        type: 'scramble',
        content: {
          words: ['ORANGE', 'BANANA', 'CHEESE', 'POTATO']
        }
      }
    ]
  },
  {
    id: 'routine',
    title: 'Daily Routine',
    icon: 'Clock',
    games: [
      {
        id: 'rout_quiz',
        name: 'Morning Routine',
        description: 'What do we do first?',
        type: 'quiz',
        content: {
          questions: [
            { text: 'First thing in the morning', options: ['Wake up', 'Sleep', 'Lunch'], answer: 'Wake up' },
            { text: 'After dinner we...', options: ['Brush teeth', 'Exercise', 'Watch TV'], answer: 'Brush teeth' },
          ]
        }
      },
      {
        id: 'rout_match',
        name: 'Activity Match',
        description: 'Match the activities.',
        type: 'match',
        content: {
          items: [
            { id: '1', left: 'Breakfast', right: 'Nonushta' },
            { id: '2', left: 'Shower', right: 'Dush' },
            { id: '3', left: 'Study', right: 'O\'qish' },
          ]
        }
      }
    ]
  },
  {
    id: 'professions',
    title: 'Professions',
    icon: 'Briefcase',
    games: [
      {
        id: 'prof_match',
        name: 'Job Matcher',
        description: 'Match jobs to places.',
        type: 'match',
        content: {
          items: [
            { id: '1', left: 'Doctor', right: 'Hospital' },
            { id: '2', left: 'Teacher', right: 'School' },
            { id: '3', left: 'Cook', right: 'Kitchen' },
          ]
        }
      },
      {
        id: 'prof_quiz',
        name: 'Future Job',
        description: 'Guess the job.',
        type: 'quiz',
        content: {
          questions: [
            { text: 'Who flies a plane?', options: ['Pilot', 'Driver', 'Baker'], answer: 'Pilot' },
            { text: 'Who paints pictures?', options: ['Artist', 'Singer', 'Worker'], answer: 'Artist' },
          ]
        }
      }
    ]
  },
  {
    id: 'travel',
    title: 'Travel',
    icon: 'Plane',
    games: [
      {
        id: 'trav_scramble',
        name: 'Travel Luggage',
        description: 'Items for your trip.',
        type: 'scramble',
        content: {
          words: ['TICKET', 'PASSPORT', 'CAMERA', 'HOTEL']
        }
      },
      {
        id: 'trav_match',
        name: 'Go places',
        description: 'Match symbols.',
        type: 'match',
        content: {
          items: [
            { id: '1', left: 'Train', right: 'Poyezd' },
            { id: '2', left: 'Bus', right: 'Avtobus' },
            { id: '3', left: 'Bicycle', right: 'Velosiped' },
          ]
        }
      }
    ]
  },
  {
    id: 'emotions',
    title: 'Emotions',
    icon: 'Smile',
    games: [
      {
        id: 'emot_quiz',
        name: 'How do you feel?',
        description: 'Emotional intelligence.',
        type: 'quiz',
        content: {
          questions: [
            { text: 'When you get a gift, you are...', options: ['Happy', 'Sad', 'Angry'], answer: 'Happy' },
            { text: 'When you hurt your knee, you are...', options: ['Sad', 'Excited', 'Bored'], answer: 'Sad' },
          ]
        }
      },
      {
        id: 'emot_match',
        name: 'Emoji Match',
        description: 'Match word to feeling.',
        type: 'match',
        content: {
          items: [
            { id: '1', left: 'Angry', right: 'G\'azab' },
            { id: '2', left: 'Scared', right: 'Qo\'rqqan' },
            { id: '3', left: 'Surprised', right: 'Hayron' },
          ]
        }
      }
    ]
  }
];
