export type QuizQuestion = {
  question: string;
  options: string[];
  correctIndex: number;
};

export type Story = {
  id: string;
  title: string;
  text: string;
  questions: QuizQuestion[];
};

export type AnimalId = 'lion' | 'elephant' | 'giraffe' | 'antelope' | 'zebra';

export type AnimalStories = {
  animalId: AnimalId;
  name: string;
  emoji: string;
  image: any;
  stories: Story[];
};

export const STORIES_DATA: AnimalStories[] = [
  {
    animalId: 'lion',
    name: 'Lion',
    emoji: '🦁',
    image: require('../assets/lion.png'),
    stories: [
      {
        id: 'lion-1',
        title: 'The Lion and the Lost Path of the Sun',
        text:
          'One morning the lion woke up and noticed that the sun had risen from the wrong side of the savannah. The shadows were strange, and the animals were confused. The lion understood that the path of the sun was lost.\n\n' +
          'He set off on a journey through tall grass and dry hills. On the way, the lion helped a little lizard find shade and saved a bird from thirst. For this, the animals showed him the way.\n\n' +
          'At the top of the hill, the lion found a stone of light. He pushed it with his paw, and the sun returned to its place. The savannah shone again, and the lion understood that a real king is the one who helps others.',
        questions: [
          {
            question: 'What did the lion notice one morning?',
            options: ['The wind disappeared', 'The sun rose from the wrong side', 'The river disappeared', 'The sky darkened'],
            correctIndex: 1,
          },
          {
            question: 'Who did the lion help on the way?',
            options: ['Turtles', 'Lizards and birds', 'Elephants', 'Antelopes'],
            correctIndex: 1,
          },
          {
            question: 'What did the other animals tell the lion?',
            options: ['Where to hide', 'How to run faster', 'The way to the hill', 'How to catch fish'],
            correctIndex: 2,
          },
          {
            question: 'What did the lion find on the top of the hill?',
            options: ['Magic tree', 'Stone of light', 'Lake', 'Cave'],
            correctIndex: 1,
          },
          {
            question: 'What conclusion did the lion make?',
            options: ['The king is the strongest', 'The king is the fastest', 'The king is the one who helps', 'The king is the one who is loud'],
            correctIndex: 2,
          },
        ],
      },

      {
        id: 'lion-2',
        title: 'The Lion and the Silent Roar',
        text:
          'One day the lion opened his mouth to roar, but no sound came out. The savannah felt unusually quiet. Some animals looked worried, because they were used to hearing the lion’s strong voice.\n\n' +
          'The lion did not panic. He walked through the grasslands and checked on everyone. He helped the antelope find a safe path, guided the young zebra back to the herd, and stood near the watering place so no one felt afraid.\n\n' +
          'That evening, a little cub said, “Even without a roar, we feel safe with you.” The lion smiled. He understood that leadership is not only a voice. It is care, courage, and doing the right thing.',
        questions: [
          {
            question: 'What problem did the lion have?',
            options: ['He lost his roar', 'He lost his tail', 'He lost his food'],
            correctIndex: 0,
          },
          {
            question: 'How did the lion help the animals?',
            options: ['He hid from everyone', 'He checked on them and guided them', 'He asked the sun to help'],
            correctIndex: 1,
          },
          {
            question: 'What is leadership in this story?',
            options: ['Being the loudest', 'Being kind and brave', 'Being the fastest'],
            correctIndex: 1,
          },
        ],
      },

      {
        id: 'lion-3',
        title: 'The Lion and the Night Watch',
        text:
          'One night, the wind was cold and the grass moved in strange ways. The animals could not sleep well. They listened to every sound and felt nervous.\n\n' +
          'The lion decided to stay awake. He walked quietly around the camp, watching the shadows and listening carefully. When he heard a frightened bird, he stood close until it calmed down.\n\n' +
          'Soon the animals realized that the lion was guarding them. They finally rested. In the morning, the lion was tired but happy. He learned that care can be stronger than fear.',
        questions: [
          {
            question: 'Why couldn’t the animals sleep?',
            options: ['They were hungry', 'The night felt scary', 'The river disappeared'],
            correctIndex: 1,
          },
          {
            question: 'What did the lion do?',
            options: ['He stayed awake and guarded', 'He ran far away', 'He climbed a tree and hid'],
            correctIndex: 0,
          },
          {
            question: 'What was stronger than fear?',
            options: ['Noise', 'Care', 'Rain'],
            correctIndex: 1,
          },
        ],
      },

      {
        id: 'lion-4',
        title: 'The Lion and the Broken Bridge of Branches',
        text:
          'After a storm, a path to the watering place was blocked by heavy branches and mud. The smaller animals tried to pass but kept slipping. Everyone became worried, because water was important.\n\n' +
          'The lion looked carefully and madeotni plan. He moved the biggest branches away with strong paws. Then he placed flat stones on the mud so others could step safely.\n\n' +
          'Soon the animals could walk across the path again. They thanked the lion, and he felt proud—not because he was strong, but because his strength helped everyone.',
        questions: [
          {
            question: 'What blocked the path?',
            options: ['Heavy branches and mud', 'A wall of ice', 'A deep hole'],
            correctIndex: 0,
          },
          {
            question: 'How did the lion fix it?',
            options: ['He waited for the sun', 'He moved branches and placed stones', 'He asked birds to carry everyone'],
            correctIndex: 1,
          },
          {
            question: 'Why did the lion feel proud?',
            options: ['Because he scared everyone', 'Because he won a race', 'Because he helped with his strength'],
            correctIndex: 2,
          },
        ],
      },

      {
        id: 'lion-5',
        title: 'The Lion and the Young Cub’s Choice',
        text:
          'A young cub wanted to be “the best” right away. He tried to roar loudly, run fast, and show off. But he often bumped into things and made others upset.\n\n' +
          'The lion sat with the cub and said, “Being great is not about showing off. It is about choosing what is right.” Together they helped a stuck beetle, shared shade with a tired bird, and carried water to a thirsty lizard.\n\n' +
          'The cub felt something warm inside. He understood that being “the best” means being helpful and respectful. The lion smiled, knowing the cub was learning true strength.',
        questions: [
          {
            question: 'What did the cub try to do at first?',
            options: ['Show off', 'Hide all day', 'Sleep all day'],
            correctIndex: 0,
          },
          {
            question: 'What did the lion teach the cub?',
            options: ['To fight', 'To choose what is right and help', 'To be angry'],
            correctIndex: 1,
          },
          {
            question: 'What did the cub understand at the end?',
            options: ['Being the best means helping', 'Being the best means shouting', 'Being the best means taking'],
            correctIndex: 0,
          },
        ],
      },
    ],
  },

  {
    animalId: 'elephant',
    name: 'Elephant',
    emoji: '🐘',
    image: require('../assets/elephant.png'),
    stories: [
      {
        id: 'elephant-1',
        title: 'The Elephant and the Mystery of the Vanishing River',
        text:
          'On a hot day, the elephant noticed that the river from which everyone drank water had disappeared. The ground became dry, and the animals felt sad and tired.\n\n' +
          'The elephant walked along the old riverbed and heard a quiet sound of water underground. He carefully raked the ground with his trunk and found large stones blocking the hidden path of the water.\n\n' +
          'With patience and strength, the elephant moved the stones aside. The water rushed back into the river. The animals cheered, and the elephant realized that true strength is needed for good deeds.',
        questions: [
          {
            question: 'What disappeared in the savannah?',
            options: ['The sun', 'The wind', 'The river', 'Trees'],
            correctIndex: 2,
          },
          {
            question: 'Where did the elephant hear the sound of water?',
            options: ['In the mountains', 'Underground', 'In the forest', 'In the cave'],
            correctIndex: 1,
          },
          {
            question: 'What did the elephant use to rake the ground?',
            options: ['With its paws', 'With its horns', 'With its trunk', 'With a stone'],
            correctIndex: 2,
          },
          {
            question: 'What blocked the path of the water?',
            options: ['Sand', 'Roots', 'Stones', 'Leaves'],
            correctIndex: 2,
          },
          {
            question: 'What did the elephant learn?',
            options: ['To run fast', 'To hide', 'To use its power for good', 'To fly'],
            correctIndex: 2,
          },
        ],
      },

      {
        id: 'elephant-2',
        title: 'The Elephant and the Small Footprints',
        text:
          'After the rain, the elephant saw tiny footprints leading away from the herd. A small animal was lost. The elephant followed the footprints carefully so he would not step on them.\n\n' +
          'He found a little mouse shivering near a bush. The elephant used his trunk to lift a leaf like an umbrella and guided the mouse back to safety.\n\n' +
          'The mouse said, “You are big, but you walk gently.” The elephant smiled and understood that kindness is shown in small steps.',
        questions: [
          {
            question: 'What did the elephant follow?',
            options: ['A rainbow', 'Tiny footprints', 'A loud roar'],
            correctIndex: 1,
          },
          {
            question: 'Who was lost?',
            options: ['A mouse', 'A lion', 'A bird'],
            correctIndex: 0,
          },
          {
            question: 'What lesson did the elephant learn?',
            options: ['Be fast', 'Be gentle and kind', 'Be noisy'],
            correctIndex: 1,
          },
        ],
      },

      {
        id: 'elephant-3',
        title: 'The Elephant and the Broken Water Pot',
        text:
          'The animals kept water in a big clay pot near the shade. One day the pot cracked, and water began to leak out. Everyone worried it would be empty soon.\n\n' +
          'The elephant found smooth mud and pressed it into the crack. Then he brought leaves and placed them around the pot to keep it cool.\n\n' +
          'The leak stopped. The animals thanked the elephant. He learned that solving problems needs calm thinking, not panic.',
        questions: [
          {
            question: 'What happened to the water pot?',
            options: ['It cracked', 'It flew away', 'It turned into stone'],
            correctIndex: 0,
          },
          {
            question: 'How did the elephant fix it?',
            options: ['He ignored it', 'He used mud to cover the crack', 'He shouted at it'],
            correctIndex: 1,
          },
          {
            question: 'What solves problems best?',
            options: ['Panic', 'Calm thinking', 'Running away'],
            correctIndex: 1,
          },
        ],
      },

      {
        id: 'elephant-4',
        title: 'The Elephant and the Quiet Hill',
        text:
          'A baby antelope was afraid of a quiet hill where the wind made strange sounds. The herd needed to pass the hill to reach fresh grass.\n\n' +
          'The elephant walked first, slowly and confidently. He showed the baby antelope that the sounds were only wind moving through dry branches.\n\n' +
          'The baby antelope felt brave and followed. The elephant learned that courage can be shared by walking beside someone.',
        questions: [
          {
            question: 'Who was afraid?',
            options: ['A baby antelope', 'A lion', 'A giraffe'],
            correctIndex: 0,
          },
          {
            question: 'What made the strange sounds?',
            options: ['Wind in branches', 'Lions roaring', 'Thunder'],
            correctIndex: 0,
          },
          {
            question: 'How did the elephant help?',
            options: ['He walked first and explained', 'He laughed', 'He ran away'],
            correctIndex: 0,
          },
        ],
      },

      {
        id: 'elephant-5',
        title: 'The Elephant and the Memory Stones',
        text:
          'The elephant loved to remember places. One day he decided to help young animals learn the way to the watering place.\n\n' +
          'He placed three special stones along the path: one shaped like a star, one smooth like a shell, and one with tiny dots. He told the young animals, “When you see these stones, you know you are on the right path.”\n\n' +
          'Soon everyone could find the way easily. The elephant learned that sharing knowledge makes the whole herd stronger.',
        questions: [
          {
            question: 'What did the elephant place on the path?',
            options: ['Feathers', 'Special stones', 'Flowers'],
            correctIndex: 1,
          },
          {
            question: 'Why did he do it?',
            options: ['To confuse others', 'To help young animals find the way', 'To decorate the ground'],
            correctIndex: 1,
          },
          {
            question: 'What makes the herd stronger?',
            options: ['Keeping secrets', 'Sharing knowledge', 'Being alone'],
            correctIndex: 1,
          },
        ],
      },
    ],
  },

  {
    animalId: 'giraffe',
    name: 'Giraffe',
    emoji: '🦒',
    image: require('../assets/giraffe.png'),
    stories: [
      {
        id: 'giraffe-1',
        title: 'The Giraffe and the Leaves of the Star Tree',
        text:
          'The giraffe dreamed of finding leaves from the tallest tree, which, according to legend, fulfilled wishes. But the tree grew far beyond the savannah.\n\n' +
          'On her journey, she helped a monkey reach a banana and helped a bird rebuild a fallen nest. At night she finally saw a tree that shone like stars.\n\n' +
          'She took one leaf and made a wish: for all the animals to live in harmony. The tree shone even brighter, and the giraffe returned home with warmth in her heart.',
        questions: [
          {
            question: 'What did the giraffe dream about?',
            options: ['To see the sea', 'To get the leaves of the magic tree', 'To learn to run', 'To find the river'],
            correctIndex: 1,
          },
          {
            question: 'Who did the giraffe help on the way?',
            options: ['To the lion', 'To the elephant', 'To the monkey and the bird', 'To the antelope'],
            correctIndex: 2,
          },
          {
            question: 'When did the giraffe see the magic tree?',
            options: ['In the morning', 'In the afternoon', 'At night', 'During the rain'],
            correctIndex: 2,
          },
          {
            question: 'What was the tree like?',
            options: ['Dry', 'Green', 'Shining like stars', 'Small'],
            correctIndex: 2,
          },
          {
            question: 'What wish did the giraffe make?',
            options: ['To become the tallest', 'To find treasure', 'Friendship between animals', 'To learn to fly'],
            correctIndex: 2,
          },
        ],
      },

      {
        id: 'giraffe-2',
        title: 'The Giraffe and the Cloud Mirror',
        text:
          'One morning the giraffe saw clouds moving fast, like a white river in the sky. She wondered what made them run.\n\n' +
          'She walked to a high hill and found a small pond that reflected the clouds like a mirror. A little bird wanted to drink but was afraid to come close.\n\n' +
          'The giraffe stood beside the pond and made the bird feel safe. The bird drank and said, “You can see far, but you also watch over others.” The giraffe learned that a high view is best when used to help.',
        questions: [
          {
            question: 'What did the pond do?',
            options: ['It reflected the clouds', 'It made fire', 'It disappeared'],
            correctIndex: 0,
          },
          {
            question: 'Who was afraid to drink?',
            options: ['A bird', 'A lion', 'A zebra'],
            correctIndex: 0,
          },
          {
            question: 'What lesson did the giraffe learn?',
            options: ['A high view can help others', 'A high view is for showing off', 'A high view is scary'],
            correctIndex: 0,
          },
        ],
      },

      {
        id: 'giraffe-3',
        title: 'The Giraffe and the Stuck Kite Leaf',
        text:
          'A strong wind carried a big leaf high into a thorny tree. The leaf flapped like a kite, and small animals tried to reach it but could not.\n\n' +
          'The giraffe gently stretched her neck and carefully pulled the leaf free without breaking the branches.\n\n' +
          'The animals clapped. The giraffe realized that careful help is sometimes better than quick help.',
        questions: [
          {
            question: 'Where was the leaf stuck?',
            options: ['In a thorny tree', 'In a river', 'Under a rock'],
            correctIndex: 0,
          },
          {
            question: 'Who could reach it?',
            options: ['The giraffe', 'The mouse', 'The turtle'],
            correctIndex: 0,
          },
          {
            question: 'What kind of help was best?',
            options: ['Careful help', 'Angry help', 'No help'],
            correctIndex: 0,
          },
        ],
      },

      {
        id: 'giraffe-4',
        title: 'The Giraffe and the Shade Map',
        text:
          'The sun was very hot, and the savannah had few shady places. The animals moved from shadow to shadow.\n\n' +
          'The giraffe used her height to find every tree that could give shade. She showed the animals a safe path: “First that tree, then the next one.”\n\n' +
          'Everyone reached the water without getting too tired. The giraffe learned that planning can be a gift to others.',
        questions: [
          {
            question: 'What problem did the animals have?',
            options: ['Too much rain', 'Too much heat and little shade', 'Too much snow'],
            correctIndex: 1,
          },
          {
            question: 'How did the giraffe help?',
            options: ['She found shade trees and made a path', 'She hid', 'She ran away'],
            correctIndex: 0,
          },
          {
            question: 'What is planning in this story?',
            options: ['A gift to others', 'A mistake', 'A joke'],
            correctIndex: 0,
          },
        ],
      },

      {
        id: 'giraffe-5',
        title: 'The Giraffe and the Gentle Greeting',
        text:
          'A new animal arrived in the savannah and felt shy. Others were curious, but the new animal stayed quiet.\n\n' +
          'The giraffe walked slowly and greeted it gently. She asked simple questions and listened without rushing.\n\n' +
          'Soon the new animal smiled and joined the group. The giraffe learned that kindness can start with a calm greeting.',
        questions: [
          {
            question: 'How did the new animal feel?',
            options: ['Shy', 'Angry', 'Sleepy'],
            correctIndex: 0,
          },
          {
            question: 'What did the giraffe do?',
            options: ['She laughed', 'She greeted gently and listened', 'She ignored it'],
            correctIndex: 1,
          },
          {
            question: 'What can kindness start with?',
            options: ['A calm greeting', 'A loud roar', 'A race'],
            correctIndex: 0,
          },
        ],
      },
    ],
  },

  {
    animalId: 'antelope',
    name: 'Antelope',
    emoji: '🦌',
    image: require('../assets/antelope.png'),
    stories: [
      {
        id: 'antelope-1',
        title: 'Antelope and the Fast Wind',
        text:
          'Antelope loved to run faster than the wind, but one day the wind disappeared. The savannah became quiet and sad.\n\n' +
          'The antelope ran to look for the wind and found it in a narrow gorge. It was stuck between rocks and could not move.\n\n' +
          'The antelope ran in circles, making air move. The rocks slowly shifted, and the wind broke free. The wind thanked the antelope and promised to always help her run.',
        questions: [
          {
            question: 'What disappeared one day?',
            options: ['The sun', 'The wind', 'Water', 'Shadow'],
            correctIndex: 1,
          },
          {
            question: 'Where did the wind get stuck?',
            options: ['In the river', 'In the forest', 'In a gorge between the rocks', 'In a cave'],
            correctIndex: 2,
          },
          {
            question: 'What did the antelope do to help the wind?',
            options: ['Screamed', 'Jumped', 'Ran in circles', 'Pushed the rocks'],
            correctIndex: 2,
          },
          {
            question: 'What happened after that?',
            options: ['It started to rain', 'The sun appeared', 'The wind broke free', 'The gorge disappeared'],
            correctIndex: 2,
          },
          {
            question: 'What did the wind promise the antelope?',
            options: ['Rain', 'Help in running', 'Protection', 'Food'],
            correctIndex: 1,
          },
        ],
      },

      {
        id: 'antelope-2',
        title: 'Antelope and the Hidden Trail',
        text:
          'One day the herd needed a safer path to the water. The usual road had deep mud after rain.\n\n' +
          'The antelope ran ahead and searched carefully. She found a hidden trail with dry ground and soft grass.\n\n' +
          'She returned and guided everyone. The antelope learned that speed is best when used to protect others.',
        questions: [
          {
            question: 'Why was the usual road bad?',
            options: ['It had deep mud', 'It was too sunny', 'It was full of snow'],
            correctIndex: 0,
          },
          {
            question: 'What did the antelope find?',
            options: ['A hidden dry trail', 'A treasure', 'A roaring lion'],
            correctIndex: 0,
          },
          {
            question: 'What is speed for in this story?',
            options: ['To show off', 'To protect and guide', 'To be alone'],
            correctIndex: 1,
          },
        ],
      },

      {
        id: 'antelope-3',
        title: 'Antelope and the Rhythm Stones',
        text:
          'The antelope liked to run with a rhythm: step-step-jump. One day she heard a strange clicking sound near the rocks.\n\n' +
          'She discovered that small stones were rolling and making music in the wind. She placed them in a line so the sound became a gentle rhythm.\n\n' +
          'The animals enjoyed the calm music. The antelope learned that even fast hearts can love peaceful sounds.',
        questions: [
          {
            question: 'What made the clicking sound?',
            options: ['Rolling stones in the wind', 'A drum', 'Thunder'],
            correctIndex: 0,
          },
          {
            question: 'What did the antelope do with the stones?',
            options: ['Threw them away', 'Placed them in a line for rhythm', 'Hid them in water'],
            correctIndex: 1,
          },
          {
            question: 'What did the animals feel?',
            options: ['Calm', 'Angry', 'Sleepy and scared'],
            correctIndex: 0,
          },
        ],
      },

      {
        id: 'antelope-4',
        title: 'Antelope and the Helping Jump',
        text:
          'A young zebra could not jump over a small stream. It was not deep, but it looked scary.\n\n' +
          'The antelope jumped over easily, then came back and showed the zebra where to step. She stayed beside the zebra until it tried.\n\n' +
          'The zebra jumped and laughed. The antelope learned that courage grows faster with a friend nearby.',
        questions: [
          {
            question: 'Who was afraid to jump?',
            options: ['A young zebra', 'A lion', 'An elephant'],
            correctIndex: 0,
          },
          {
            question: 'How did the antelope help?',
            options: ['She showed where to step and stayed nearby', 'She pushed the zebra', 'She left'],
            correctIndex: 0,
          },
          {
            question: 'How does courage grow?',
            options: ['With a friend nearby', 'By being alone', 'By shouting'],
            correctIndex: 0,
          },
        ],
      },

      {
        id: 'antelope-5',
        title: 'Antelope and the Morning Promise',
        text:
          'Every morning the antelope ran to greet the sunrise. One day she saw a small bird with a hurt wing.\n\n' +
          'Instead of running far, she stayed and brought the bird soft grass and water. She waited until the bird felt better.\n\n' +
          'The bird said, “Thank you for stopping.” The antelope learned that sometimes the best choice is to slow down for kindness.',
        questions: [
          {
            question: 'What did the antelope do every morning?',
            options: ['Run to greet the sunrise', 'Sleep', 'Hide in grass'],
            correctIndex: 0,
          },
          {
            question: 'What did she find?',
            options: ['A hurt bird', 'A gold stone', 'A lost river'],
            correctIndex: 0,
          },
          {
            question: 'What did she learn?',
            options: ['Slow down for kindness', 'Run away from problems', 'Never stop'],
            correctIndex: 0,
          },
        ],
      },
    ],
  },

  {
    animalId: 'zebra',
    name: 'Zebra',
    emoji: '🦓',
    image: require('../assets/zebra.png'),
    stories: [
      {
        id: 'zebra-1',
        title: 'Zebra and the Magic Stripes',
        text:
          'The zebra noticed that its stripes began to disappear. It was scared because the stripes helped it hide in tall grass.\n\n' +
          'The old turtle said, “Stripes fade when someone forgets who they are.” The zebra traveled and helped other animals, staying honest and brave.\n\n' +
          'When the zebra returned home, the stripes became even brighter. The zebra understood: being yourself is truly magic.',
        questions: [
          {
            question: 'What started to disappear from the zebra?',
            options: ['Tail', 'Eyes', 'Stripes', 'Hooves'],
            correctIndex: 2,
          },
          {
            question: 'Who explained the reason to the zebra?',
            options: ['Lion', 'Elephant', 'Old turtle', 'Bird'],
            correctIndex: 2,
          },
          {
            question: 'When do the stripes disappear?',
            options: ['When it’s cold', 'When it’s dark', 'When you forget who you are', 'When it’s raining'],
            correctIndex: 2,
          },
          {
            question: 'What did the zebra do during the journey?',
            options: ['Hiding', 'Helping other animals', 'Sleeping', 'Running away from everyone'],
            correctIndex: 1,
          },
          {
            question: 'What conclusion did the zebra make?',
            options: ['You have to be strong', 'You have to be fast', 'Being yourself is magic', 'You have to be invisible'],
            correctIndex: 2,
          },
        ],
      },

      {
        id: 'zebra-2',
        title: 'Zebra and the Shadow Game',
        text:
          'At sunset, the zebra saw long shadows on the ground. They looked like strange animals.\n\n' +
          'Some little animals became scared, but the zebra showed them how shadows change when you move. They played a fun shadow game together.\n\n' +
          'Everyone laughed, and fear disappeared. The zebra learned that understanding can turn fear into play.',
        questions: [
          {
            question: 'What looked scary at sunset?',
            options: ['Long shadows', 'Snow', 'Big waves'],
            correctIndex: 0,
          },
          {
            question: 'What did the zebra do?',
            options: ['Ran away', 'Made a shadow game', 'Shouted loudly'],
            correctIndex: 1,
          },
          {
            question: 'What can turn fear into play?',
            options: ['Understanding', 'Anger', 'Silence'],
            correctIndex: 0,
          },
        ],
      },

      {
        id: 'zebra-3',
        title: 'Zebra and the Stripe Bridge',
        text:
          'After rain, a narrow stream cut the path. The herd needed to cross safely.\n\n' +
          'The zebra noticed flat stones in the water forming a line, like stripes. He stepped carefully and showed the others how to cross.\n\n' +
          'Everyone reached the other side. The zebra learned that calm steps can lead the way.',
        questions: [
          {
            question: 'What blocked the path?',
            options: ['A stream', 'A wall', 'A fire'],
            correctIndex: 0,
          },
          {
            question: 'What helped them cross?',
            options: ['Flat stones in a line', 'A big boat', 'A rope'],
            correctIndex: 0,
          },
          {
            question: 'What leads the way?',
            options: ['Calm steps', 'Loud noise', 'Big jumps'],
            correctIndex: 0,
          },
        ],
      },

      {
        id: 'zebra-4',
        title: 'Zebra and the Mirror Pond',
        text:
          'The zebra found a pond that reflected everything like a mirror. He stared at his stripes and felt unsure: “Are my stripes really special?”\n\n' +
          'A bird said, “Every zebra has different stripes, like fingerprints.” The zebra looked again and saw his own pattern.\n\n' +
          'He smiled and felt proud. The zebra learned that uniqueness is something to celebrate.',
        questions: [
          {
            question: 'What did the pond do?',
            options: ['Reflected like a mirror', 'Made bubbles', 'Was empty'],
            correctIndex: 0,
          },
          {
            question: 'What did the bird say about stripes?',
            options: ['All stripes are the same', 'Stripes are like fingerprints', 'Stripes are fake'],
            correctIndex: 1,
          },
          {
            question: 'What did the zebra learn?',
            options: ['Uniqueness is to celebrate', 'Hide from everyone', 'Change yourself'],
            correctIndex: 0,
          },
        ],
      },

      {
        id: 'zebra-5',
        title: 'Zebra and the Lost Little One',
        text:
          'A baby zebra wandered away and could not find the herd. The grass looked the same everywhere.\n\n' +
          'The zebra listened carefully and noticed the sound of hooves in the distance. He stood tall and made gentle clicking sounds so the baby could follow.\n\n' +
          'The baby zebra returned safely. The zebra learned that helping others sometimes starts with listening.',
        questions: [
          {
            question: 'Who was lost?',
            options: ['A baby zebra', 'A lion', 'A giraffe'],
            correctIndex: 0,
          },
          {
            question: 'How did the zebra help?',
            options: ['He listened and made gentle sounds', 'He ignored it', 'He ran far away'],
            correctIndex: 0,
          },
          {
            question: 'What does helping start with here?',
            options: ['Listening', 'Shouting', 'Sleeping'],
            correctIndex: 0,
          },
        ],
      },
    ],
  },
];
