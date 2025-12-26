// Complete Assessment Data - 60 Questions in French
// Foundations of IT for Cybersecurity
// Grouped by theme with randomization support

export type QuestionType = 'mcq' | 'truefalse' | 'written' | 'command';
export type ThemeType = 'fundamentals' | 'networking' | 'os' | 'security';

export interface Question {
  id: number;
  type: QuestionType;
  theme: ThemeType;
  question: string;
  options?: string[];
  correctAnswer: string | string[];
  keywords?: string[]; // For written/command answer evaluation
  points: number;
}

// Theme labels in French
export const QUESTION_THEMES: Record<ThemeType, string> = {
  fundamentals: 'Fondements Informatiques',
  networking: 'Réseaux et Protocoles',
  os: 'Systèmes d\'Exploitation et Virtualisation',
  security: 'Sécurité et Cryptographie'
};

export const ASSESSMENT_QUESTIONS: Question[] = [
  // ==========================================
  // FONDEMENTS INFORMATIQUES (15 questions)
  // ==========================================
  {
    id: 1,
    type: 'mcq',
    theme: 'fundamentals',
    question: 'Qu\'est-ce qu\'un système d\'exploitation ?',
    options: [
      'Un logiciel qui gère le matériel et les ressources de l\'ordinateur',
      'Un programme pour naviguer sur Internet',
      'Un type de disque dur',
      'Un périphérique de stockage externe'
    ],
    correctAnswer: 'Un logiciel qui gère le matériel et les ressources de l\'ordinateur',
    points: 1
  },
  {
    id: 2,
    type: 'truefalse',
    theme: 'fundamentals',
    question: 'La RAM (mémoire vive) conserve les données même après l\'extinction de l\'ordinateur.',
    correctAnswer: 'false',
    points: 1
  },
  {
    id: 3,
    type: 'mcq',
    theme: 'fundamentals',
    question: 'Quelle est la différence principale entre le matériel (hardware) et le logiciel (software) ?',
    options: [
      'Le matériel est physique, le logiciel est immatériel (instructions)',
      'Le matériel coûte plus cher que le logiciel',
      'Le logiciel est toujours gratuit, le matériel est payant',
      'Il n\'y a pas de différence'
    ],
    correctAnswer: 'Le matériel est physique, le logiciel est immatériel (instructions)',
    points: 1
  },
  {
    id: 4,
    type: 'mcq',
    theme: 'fundamentals',
    question: 'Quel composant est considéré comme le "cerveau" de l\'ordinateur ?',
    options: [
      'Le processeur (CPU)',
      'Le disque dur',
      'La carte graphique',
      'La mémoire RAM'
    ],
    correctAnswer: 'Le processeur (CPU)',
    points: 1
  },
  {
    id: 5,
    type: 'written',
    theme: 'fundamentals',
    question: 'Expliquez brièvement la différence entre un fichier et un dossier.',
    correctAnswer: 'Un fichier contient des données ou des informations, tandis qu\'un dossier (répertoire) sert à organiser et contenir des fichiers et d\'autres dossiers.',
    keywords: ['contient', 'données', 'organiser', 'répertoire', 'informations'],
    points: 2
  },
  {
    id: 6,
    type: 'mcq',
    theme: 'fundamentals',
    question: 'Quelle unité de mesure est la plus grande ?',
    options: [
      '1 Téraoctet (TB)',
      '1 Gigaoctet (GB)',
      '1 Mégaoctet (MB)',
      '1 Kilooctet (KB)'
    ],
    correctAnswer: '1 Téraoctet (TB)',
    points: 1
  },
  {
    id: 7,
    type: 'truefalse',
    theme: 'fundamentals',
    question: 'Un périphérique d\'entrée permet d\'envoyer des informations vers l\'ordinateur (ex: clavier, souris).',
    correctAnswer: 'true',
    points: 1
  },
  {
    id: 8,
    type: 'mcq',
    theme: 'fundamentals',
    question: 'Quel format de fichier est généralement utilisé pour les images ?',
    options: [
      '.jpg ou .png',
      '.txt',
      '.exe',
      '.mp3'
    ],
    correctAnswer: '.jpg ou .png',
    points: 1
  },
  {
    id: 9,
    type: 'mcq',
    theme: 'fundamentals',
    question: 'Quel composant stocke les données de manière permanente même sans alimentation électrique ?',
    options: [
      'Le disque dur (HDD) ou SSD',
      'La mémoire RAM',
      'Le cache CPU',
      'Les registres du processeur'
    ],
    correctAnswer: 'Le disque dur (HDD) ou SSD',
    points: 1
  },
  {
    id: 10,
    type: 'written',
    theme: 'fundamentals',
    question: 'Qu\'est-ce qu\'un BIOS/UEFI et quel est son rôle principal lors du démarrage d\'un ordinateur ?',
    correctAnswer: 'Le BIOS/UEFI est un firmware qui initialise le matériel lors du démarrage et charge le système d\'exploitation depuis le périphérique de stockage.',
    keywords: ['firmware', 'initialiser', 'matériel', 'démarrage', 'charger', 'système', 'boot'],
    points: 3
  },
  {
    id: 11,
    type: 'mcq',
    theme: 'fundamentals',
    question: 'Quelle est la fonction principale du GPU (Graphics Processing Unit) ?',
    options: [
      'Traiter les calculs graphiques et les rendus visuels',
      'Stocker les données du système',
      'Gérer les connexions réseau',
      'Contrôler les périphériques USB'
    ],
    correctAnswer: 'Traiter les calculs graphiques et les rendus visuels',
    points: 1
  },
  {
    id: 12,
    type: 'truefalse',
    theme: 'fundamentals',
    question: 'Un SSD (Solid State Drive) est généralement plus rapide qu\'un disque dur traditionnel (HDD) car il n\'a pas de pièces mécaniques.',
    correctAnswer: 'true',
    points: 1
  },
  {
    id: 13,
    type: 'mcq',
    theme: 'fundamentals',
    question: 'Dans l\'architecture von Neumann, quel bus transporte les instructions et les données entre la mémoire et le processeur ?',
    options: [
      'Le bus système (bus de données et d\'adresses)',
      'Le bus USB uniquement',
      'Le bus graphique PCIe',
      'Le bus audio'
    ],
    correctAnswer: 'Le bus système (bus de données et d\'adresses)',
    points: 2
  },
  {
    id: 14,
    type: 'written',
    theme: 'fundamentals',
    question: 'Expliquez ce qu\'est un processus et un thread. Quelle est leur relation ?',
    correctAnswer: 'Un processus est un programme en cours d\'exécution avec son propre espace mémoire. Un thread est une unité d\'exécution au sein d\'un processus qui partage la mémoire avec les autres threads du même processus.',
    keywords: ['programme', 'exécution', 'mémoire', 'unité', 'partage', 'espace'],
    points: 3
  },
  {
    id: 15,
    type: 'mcq',
    theme: 'fundamentals',
    question: 'Quel type de mémoire est le plus rapide mais aussi le plus petit en capacité ?',
    options: [
      'Les registres du processeur',
      'La mémoire cache L3',
      'La mémoire RAM',
      'Le disque SSD'
    ],
    correctAnswer: 'Les registres du processeur',
    points: 2
  },

  // ==========================================
  // RÉSEAUX ET PROTOCOLES (15 questions)
  // ==========================================
  {
    id: 16,
    type: 'mcq',
    theme: 'networking',
    question: 'Que signifie LAN ?',
    options: [
      'Local Area Network (Réseau local)',
      'Large Area Network',
      'Linear Access Network',
      'Long Address Network'
    ],
    correctAnswer: 'Local Area Network (Réseau local)',
    points: 1
  },
  {
    id: 17,
    type: 'written',
    theme: 'networking',
    question: 'Quel est le rôle principal d\'un routeur dans un réseau ?',
    correctAnswer: 'Le routeur permet de connecter différents réseaux entre eux et d\'acheminer les données entre ces réseaux, notamment pour accéder à Internet.',
    keywords: ['connecter', 'réseaux', 'acheminer', 'données', 'internet', 'route'],
    points: 2
  },
  {
    id: 18,
    type: 'truefalse',
    theme: 'networking',
    question: 'Une adresse IP est une identification unique permettant de localiser un appareil sur un réseau.',
    correctAnswer: 'true',
    points: 1
  },
  {
    id: 19,
    type: 'mcq',
    theme: 'networking',
    question: 'Qu\'est-ce qu\'Internet ?',
    options: [
      'Un réseau mondial interconnectant des millions d\'ordinateurs',
      'Un logiciel de navigation web',
      'Un type d\'ordinateur',
      'Une entreprise de télécommunication'
    ],
    correctAnswer: 'Un réseau mondial interconnectant des millions d\'ordinateurs',
    points: 1
  },
  {
    id: 20,
    type: 'mcq',
    theme: 'networking',
    question: 'Quel protocole est principalement utilisé pour naviguer sur le Web ?',
    options: [
      'HTTP/HTTPS',
      'FTP',
      'SMTP',
      'SSH'
    ],
    correctAnswer: 'HTTP/HTTPS',
    points: 1
  },
  {
    id: 21,
    type: 'truefalse',
    theme: 'networking',
    question: 'Un serveur DNS traduit les noms de domaine (ex: google.com) en adresses IP.',
    correctAnswer: 'true',
    points: 1
  },
  {
    id: 22,
    type: 'mcq',
    theme: 'networking',
    question: 'Quelle est la différence entre un réseau local (LAN) et Internet ?',
    options: [
      'Un LAN est limité à un lieu géographique, Internet est mondial',
      'Internet est plus lent qu\'un LAN',
      'Un LAN ne peut pas connecter plus de 2 ordinateurs',
      'Il n\'y a aucune différence'
    ],
    correctAnswer: 'Un LAN est limité à un lieu géographique, Internet est mondial',
    points: 1
  },
  {
    id: 23,
    type: 'mcq',
    theme: 'networking',
    question: 'Quelle couche du modèle OSI est responsable du routage des paquets entre différents réseaux ?',
    options: [
      'Couche 3 - Réseau',
      'Couche 1 - Physique',
      'Couche 4 - Transport',
      'Couche 7 - Application'
    ],
    correctAnswer: 'Couche 3 - Réseau',
    points: 2
  },
  {
    id: 24,
    type: 'written',
    theme: 'networking',
    question: 'Expliquez la différence entre TCP et UDP. Donnez un exemple d\'utilisation pour chacun.',
    correctAnswer: 'TCP est un protocole fiable avec accusé de réception, utilisé pour le web ou les emails. UDP est plus rapide mais sans garantie de livraison, utilisé pour le streaming ou les jeux en ligne.',
    keywords: ['fiable', 'accusé', 'réception', 'rapide', 'garantie', 'streaming', 'connexion'],
    points: 3
  },
  {
    id: 25,
    type: 'mcq',
    theme: 'networking',
    question: 'Quelle plage d\'adresses IP est réservée aux réseaux privés de classe C ?',
    options: [
      '192.168.0.0 à 192.168.255.255',
      '10.0.0.0 à 10.255.255.255',
      '172.16.0.0 à 172.31.255.255',
      '224.0.0.0 à 239.255.255.255'
    ],
    correctAnswer: '192.168.0.0 à 192.168.255.255',
    points: 2
  },
  {
    id: 26,
    type: 'command',
    theme: 'networking',
    question: 'Quelle commande permet d\'afficher la configuration réseau d\'une machine Linux (adresses IP, masque, etc.) ?',
    correctAnswer: ['ip addr', 'ip a', 'ifconfig', 'ip address'],
    keywords: ['ip', 'ifconfig', 'addr'],
    points: 2
  },
  {
    id: 27,
    type: 'mcq',
    theme: 'networking',
    question: 'Quel port est utilisé par défaut par le protocole SSH ?',
    options: [
      'Port 22',
      'Port 80',
      'Port 443',
      'Port 21'
    ],
    correctAnswer: 'Port 22',
    points: 1
  },
  {
    id: 28,
    type: 'truefalse',
    theme: 'networking',
    question: 'Le protocole ARP permet de résoudre une adresse IP en adresse MAC sur un réseau local.',
    correctAnswer: 'true',
    points: 2
  },
  {
    id: 29,
    type: 'written',
    theme: 'networking',
    question: 'Qu\'est-ce qu\'un VLAN et quel est son principal avantage en termes de sécurité réseau ?',
    correctAnswer: 'Un VLAN (Virtual LAN) permet de segmenter logiquement un réseau physique en plusieurs réseaux virtuels isolés, limitant ainsi la propagation du trafic et améliorant la sécurité.',
    keywords: ['segment', 'virtuel', 'isolé', 'trafic', 'logique', 'sépar'],
    points: 3
  },
  {
    id: 30,
    type: 'mcq',
    theme: 'networking',
    question: 'Quel protocole est utilisé pour obtenir automatiquement une adresse IP sur un réseau ?',
    options: [
      'DHCP',
      'DNS',
      'FTP',
      'SNMP'
    ],
    correctAnswer: 'DHCP',
    points: 1
  },

  // ==========================================
  // SYSTÈMES D'EXPLOITATION ET VIRTUALISATION (15 questions)
  // ==========================================
  {
    id: 31,
    type: 'mcq',
    theme: 'os',
    question: 'Lequel de ces systèmes d\'exploitation est open source ?',
    options: [
      'Linux',
      'Windows',
      'macOS',
      'iOS'
    ],
    correctAnswer: 'Linux',
    points: 1
  },
  {
    id: 32,
    type: 'written',
    theme: 'os',
    question: 'Expliquez brièvement à quoi sert une machine virtuelle (VM).',
    correctAnswer: 'Une machine virtuelle permet d\'exécuter un système d\'exploitation complet à l\'intérieur d\'un autre système d\'exploitation, créant ainsi un environnement isolé.',
    keywords: ['système', 'exploitation', 'isolé', 'environnement', 'exécuter', 'simuler'],
    points: 2
  },
  {
    id: 33,
    type: 'truefalse',
    theme: 'os',
    question: 'Windows et Linux sont tous deux des systèmes d\'exploitation.',
    correctAnswer: 'true',
    points: 1
  },
  {
    id: 34,
    type: 'mcq',
    theme: 'os',
    question: 'Quel est l\'avantage principal de la virtualisation ?',
    options: [
      'Exécuter plusieurs systèmes sur une seule machine physique',
      'Rendre l\'ordinateur plus rapide',
      'Augmenter l\'espace de stockage',
      'Éliminer les virus'
    ],
    correctAnswer: 'Exécuter plusieurs systèmes sur une seule machine physique',
    points: 1
  },
  {
    id: 35,
    type: 'command',
    theme: 'os',
    question: 'Écrivez une commande Linux pour afficher les fichiers et dossiers dans le répertoire courant (y compris les fichiers cachés).',
    correctAnswer: ['ls -a', 'ls -la', 'ls -al', 'ls --all'],
    keywords: ['ls', '-a'],
    points: 2
  },
  {
    id: 36,
    type: 'mcq',
    theme: 'os',
    question: 'Quel est le rôle du noyau (kernel) dans un système d\'exploitation ?',
    options: [
      'Gérer les ressources matérielles et fournir des services aux processus',
      'Afficher l\'interface graphique utilisateur',
      'Stocker les fichiers utilisateur',
      'Naviguer sur Internet'
    ],
    correctAnswer: 'Gérer les ressources matérielles et fournir des services aux processus',
    points: 2
  },
  {
    id: 37,
    type: 'command',
    theme: 'os',
    question: 'Quelle commande Linux permet de changer les permissions d\'un fichier pour le rendre exécutable par le propriétaire ?',
    correctAnswer: ['chmod u+x', 'chmod +x', 'chmod 700', 'chmod 755'],
    keywords: ['chmod', '+x', '7'],
    points: 2
  },
  {
    id: 38,
    type: 'truefalse',
    theme: 'os',
    question: 'Un hyperviseur de type 1 (bare-metal) s\'exécute directement sur le matériel sans système d\'exploitation hôte.',
    correctAnswer: 'true',
    points: 2
  },
  {
    id: 39,
    type: 'mcq',
    theme: 'os',
    question: 'Quelle technologie de conteneurisation est la plus populaire pour isoler des applications ?',
    options: [
      'Docker',
      'VMware',
      'VirtualBox',
      'Hyper-V'
    ],
    correctAnswer: 'Docker',
    points: 1
  },
  {
    id: 40,
    type: 'written',
    theme: 'os',
    question: 'Quelle est la différence principale entre un conteneur et une machine virtuelle en termes de ressources système ?',
    correctAnswer: 'Un conteneur partage le noyau du système hôte et est plus léger, tandis qu\'une VM inclut un système d\'exploitation complet et nécessite plus de ressources.',
    keywords: ['noyau', 'partage', 'léger', 'complet', 'ressources', 'isolé'],
    points: 3
  },
  {
    id: 41,
    type: 'command',
    theme: 'os',
    question: 'Quelle commande permet d\'afficher les processus en cours d\'exécution sous Linux ?',
    correctAnswer: ['ps', 'ps aux', 'top', 'htop', 'ps -ef'],
    keywords: ['ps', 'top'],
    points: 1
  },
  {
    id: 42,
    type: 'mcq',
    theme: 'os',
    question: 'Sous Linux, quel répertoire contient les fichiers de configuration système ?',
    options: [
      '/etc',
      '/home',
      '/var',
      '/tmp'
    ],
    correctAnswer: '/etc',
    points: 1
  },
  {
    id: 43,
    type: 'truefalse',
    theme: 'os',
    question: 'Le fichier /etc/passwd sous Linux contient les mots de passe chiffrés des utilisateurs.',
    correctAnswer: 'false',
    points: 2
  },
  {
    id: 44,
    type: 'mcq',
    theme: 'os',
    question: 'Quel système de fichiers est natif à Windows NT et supporte les permissions avancées ?',
    options: [
      'NTFS',
      'FAT32',
      'ext4',
      'HFS+'
    ],
    correctAnswer: 'NTFS',
    points: 1
  },
  {
    id: 45,
    type: 'command',
    theme: 'os',
    question: 'Quelle commande permet de créer un nouveau répertoire sous Linux ?',
    correctAnswer: ['mkdir', 'mkdir -p'],
    keywords: ['mkdir'],
    points: 1
  },

  // ==========================================
  // SÉCURITÉ ET CRYPTOGRAPHIE (15 questions)
  // ==========================================
  {
    id: 46,
    type: 'mcq',
    theme: 'security',
    question: 'Qu\'est-ce qu\'un logiciel malveillant (malware) ?',
    options: [
      'Un programme conçu pour endommager ou infiltrer un système',
      'Un antivirus',
      'Un système d\'exploitation',
      'Un navigateur web'
    ],
    correctAnswer: 'Un programme conçu pour endommager ou infiltrer un système',
    points: 1
  },
  {
    id: 47,
    type: 'mcq',
    theme: 'security',
    question: 'Qu\'est-ce que le phishing (hameçonnage) ?',
    options: [
      'Une technique pour voler des informations en se faisant passer pour une entité de confiance',
      'Un type de pare-feu',
      'Un protocole de sécurité',
      'Un logiciel antivirus'
    ],
    correctAnswer: 'Une technique pour voler des informations en se faisant passer pour une entité de confiance',
    points: 1
  },
  {
    id: 48,
    type: 'truefalse',
    theme: 'security',
    question: 'Un mot de passe fort doit contenir au moins 12 caractères avec des lettres majuscules, minuscules, des chiffres et des symboles.',
    correctAnswer: 'true',
    points: 1
  },
  {
    id: 49,
    type: 'written',
    theme: 'security',
    question: 'Citez trois bonnes pratiques pour protéger vos informations personnelles en ligne.',
    correctAnswer: 'Utiliser des mots de passe forts et différents pour chaque compte, activer l\'authentification à deux facteurs, ne pas cliquer sur des liens suspects, mettre à jour régulièrement ses logiciels, utiliser un gestionnaire de mots de passe.',
    keywords: ['mot de passe', 'authentification', 'deux facteurs', 'mise à jour', 'antivirus', 'gestionnaire'],
    points: 3
  },
  {
    id: 50,
    type: 'mcq',
    theme: 'security',
    question: 'Qu\'est-ce que le chiffrement (encryption) ?',
    options: [
      'Une méthode pour transformer des données en un format illisible sans clé',
      'Un type de virus',
      'Une technique de compression de fichiers',
      'Un système d\'exploitation sécurisé'
    ],
    correctAnswer: 'Une méthode pour transformer des données en un format illisible sans clé',
    points: 1
  },
  {
    id: 51,
    type: 'truefalse',
    theme: 'security',
    question: 'Un pare-feu (firewall) aide à protéger un réseau en contrôlant le trafic entrant et sortant.',
    correctAnswer: 'true',
    points: 1
  },
  {
    id: 52,
    type: 'mcq',
    theme: 'security',
    question: 'Quelle action est la PLUS sûre lorsque vous recevez un email suspect ?',
    options: [
      'Ne pas cliquer sur les liens et supprimer l\'email',
      'Cliquer pour voir ce que c\'est',
      'Répondre pour demander plus d\'informations',
      'Transférer l\'email à tous vos contacts'
    ],
    correctAnswer: 'Ne pas cliquer sur les liens et supprimer l\'email',
    points: 1
  },
  {
    id: 53,
    type: 'mcq',
    theme: 'security',
    question: 'Quelle est la différence entre le chiffrement symétrique et asymétrique ?',
    options: [
      'Symétrique utilise une seule clé, asymétrique utilise une paire de clés (publique/privée)',
      'Symétrique est plus lent qu\'asymétrique',
      'Asymétrique n\'utilise aucune clé',
      'Il n\'y a pas de différence'
    ],
    correctAnswer: 'Symétrique utilise une seule clé, asymétrique utilise une paire de clés (publique/privée)',
    points: 2
  },
  {
    id: 54,
    type: 'truefalse',
    theme: 'security',
    question: 'Il est sécuritaire de partager son mot de passe avec des collègues de confiance pour faciliter le travail.',
    correctAnswer: 'false',
    points: 1
  },
  {
    id: 55,
    type: 'command',
    theme: 'security',
    question: 'Quel protocole sécurisé est utilisé pour naviguer en toute sécurité sur le Web ? (Tapez l\'acronyme)',
    correctAnswer: ['https', 'HTTPS'],
    keywords: ['https'],
    points: 1
  },
  {
    id: 56,
    type: 'mcq',
    theme: 'security',
    question: 'Qu\'est-ce qu\'une attaque par force brute (brute force) ?',
    options: [
      'Tester systématiquement toutes les combinaisons possibles de mots de passe',
      'Envoyer un email frauduleux',
      'Installer un logiciel malveillant',
      'Écouter le trafic réseau'
    ],
    correctAnswer: 'Tester systématiquement toutes les combinaisons possibles de mots de passe',
    points: 2
  },
  {
    id: 57,
    type: 'written',
    theme: 'security',
    question: 'Expliquez ce qu\'est une attaque de type "Man-in-the-Middle" (MITM) et comment s\'en protéger.',
    correctAnswer: 'Une attaque MITM consiste à intercepter et potentiellement modifier les communications entre deux parties sans leur consentement. Se protéger avec HTTPS, VPN, et vérification des certificats.',
    keywords: ['intercept', 'communication', 'https', 'vpn', 'certificat', 'chiffr'],
    points: 3
  },
  {
    id: 58,
    type: 'mcq',
    theme: 'security',
    question: 'Quel algorithme de hachage est considéré comme obsolète et vulnérable aux collisions ?',
    options: [
      'MD5',
      'SHA-256',
      'SHA-3',
      'bcrypt'
    ],
    correctAnswer: 'MD5',
    points: 2
  },
  {
    id: 59,
    type: 'mcq',
    theme: 'security',
    question: 'Qu\'est-ce qu\'un ransomware ?',
    options: [
      'Un malware qui chiffre les données et demande une rançon pour les déchiffrer',
      'Un logiciel de sauvegarde',
      'Un type de pare-feu',
      'Un protocole de transfert sécurisé'
    ],
    correctAnswer: 'Un malware qui chiffre les données et demande une rançon pour les déchiffrer',
    points: 1
  },
  {
    id: 60,
    type: 'written',
    theme: 'security',
    question: 'Qu\'est-ce que l\'authentification multifacteur (MFA) et quels sont les trois types de facteurs d\'authentification ?',
    correctAnswer: 'MFA utilise plusieurs méthodes de vérification. Les trois facteurs sont: quelque chose que vous savez (mot de passe), quelque chose que vous avez (téléphone, token), quelque chose que vous êtes (biométrie).',
    keywords: ['savez', 'avez', 'êtes', 'mot de passe', 'biométrie', 'token', 'téléphone', 'facteur'],
    points: 3
  }
];

// Shuffle function for randomizing questions per student
export function shuffleQuestions(questions: Question[]): Question[] {
  const shuffled = [...questions];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Get questions grouped by theme (for results display)
export function getQuestionsByTheme(): Record<ThemeType, Question[]> {
  const grouped: Record<ThemeType, Question[]> = {
    fundamentals: [],
    networking: [],
    os: [],
    security: []
  };
  
  ASSESSMENT_QUESTIONS.forEach(q => {
    grouped[q.theme].push(q);
  });
  
  return grouped;
}

export const TOTAL_POINTS = ASSESSMENT_QUESTIONS.reduce((sum, q) => sum + q.points, 0);
export const ASSESSMENT_DURATION_MINUTES = 60;
export const STAFF_PASSWORD = 'cyber2025'; // Change this for production
