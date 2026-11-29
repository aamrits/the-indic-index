export type TermCategory =
  | "sage"
  | "king"
  | "character"
  | "scripture"
  | "concept";

export interface CuratedTerm {
  id: string;
  label: string;
  category: TermCategory;
  weight: number;
}

export const CURATED_TERMS: CuratedTerm[] = [
  // Sages
  { id: "vyasa", label: "Vyāsa", category: "sage", weight: 83 },
  { id: "valmiki", label: "Vālmīki", category: "sage", weight: 78 },
  { id: "vasistha", label: "Vasiṣṭha", category: "sage", weight: 58 },
  { id: "visvamitra", label: "Viśvāmitra", category: "sage", weight: 55 },
  { id: "narada", label: "Nārada", category: "sage", weight: 51 },
  { id: "agastya", label: "Agastya", category: "sage", weight: 49 },
  { id: "astavakra", label: "Aṣṭāvakra", category: "sage", weight: 45 },
  { id: "yajnavalkya", label: "Yājñavalkya", category: "sage", weight: 43 },
  { id: "durvasa", label: "Durvāsā", category: "sage", weight: 28 },
  { id: "bharadvaja", label: "Bharadvāja", category: "sage", weight: 27 },
  { id: "kasyapa", label: "Kaśyapa", category: "sage", weight: 26 },
  { id: "bhrgu", label: "Bhṛgu", category: "sage", weight: 24 },
  { id: "gautama", label: "Gautama", category: "sage", weight: 23 },
  { id: "atri", label: "Atri", category: "sage", weight: 21 },
  { id: "angiras", label: "Aṅgiras", category: "sage", weight: 20 },
  { id: "jamadagni", label: "Jamadagni", category: "sage", weight: 18 },
  { id: "marici", label: "Marīci", category: "sage", weight: 17 },
  { id: "pulastya", label: "Pulastya", category: "sage", weight: 16 },
  { id: "pulaha", label: "Pulaha", category: "sage", weight: 15 },
  { id: "kratu", label: "Kratu", category: "sage", weight: 14 },

  // Kings
  { id: "rama", label: "Rāma", category: "king", weight: 97 },
  { id: "ravana", label: "Rāvaṇa", category: "king", weight: 76 },
  { id: "bharata", label: "Bharata", category: "king", weight: 64 },
  { id: "yudhisthira", label: "Yudhiṣṭhira", category: "king", weight: 62 },
  { id: "sugriva", label: "Sugrīva", category: "king", weight: 53 },
  { id: "dasaratha", label: "Daśaratha", category: "king", weight: 52 },
  { id: "vibhishana", label: "Vibhīṣaṇa", category: "king", weight: 50 },
  { id: "janaka", label: "Janaka", category: "king", weight: 46 },
  { id: "dhrtarastra", label: "Dhṛtarāṣṭra", category: "king", weight: 45 },
  { id: "vali", label: "Vālī", category: "king", weight: 39 },
  { id: "krsna", label: "Kṛṣṇa", category: "king", weight: 98 },

  // Characters
  { id: "sita", label: "Sītā", category: "character", weight: 94 },
  { id: "arjuna", label: "Arjuna", category: "character", weight: 91 },
  { id: "hanuman", label: "Hanumān", category: "character", weight: 88 },
  { id: "sankaracarya", label: "Śaṅkarācārya", category: "character", weight: 84 },
  { id: "bhisma", label: "Bhīṣma", category: "character", weight: 80 },
  { id: "draupadi", label: "Draupadī", category: "character", weight: 72 },
  { id: "karna", label: "Karṇa", category: "character", weight: 69 },
  { id: "lakshmana", label: "Lakṣmaṇa", category: "character", weight: 68 },
  { id: "duryodhana", label: "Duryodhana", category: "character", weight: 65 },
  { id: "drona", label: "Droṇa", category: "character", weight: 57 },
  { id: "kunti", label: "Kuntī", category: "character", weight: 55 },
  { id: "vidura", label: "Vidura", category: "character", weight: 49 },
  { id: "bhima", label: "Bhīma", category: "character", weight: 48 },
  { id: "abhimanyu", label: "Abhimanyu", category: "character", weight: 47 },
  { id: "kaikeyi", label: "Kaikeyī", category: "character", weight: 44 },
  { id: "gandhari", label: "Gāndhārī", category: "character", weight: 43 },
  { id: "kausalya", label: "Kausalyā", category: "character", weight: 42 },
  { id: "sakuni", label: "Śakuni", category: "character", weight: 41 },
  { id: "sumitra", label: "Sumitrā", category: "character", weight: 41 },
  { id: "indrajit", label: "Indrajit", category: "character", weight: 40 },
  { id: "asvatthama", label: "Aśvatthāmā", category: "character", weight: 39 },
  { id: "kumbhakarna", label: "Kumbhakarṇa", category: "character", weight: 38 },
  { id: "jambavan", label: "Jāmbavān", category: "character", weight: 36 },
  { id: "nakula", label: "Nakula", category: "character", weight: 35 },
  { id: "sahadeva", label: "Sahadeva", category: "character", weight: 34 },
  { id: "jatayu", label: "Jaṭāyu", category: "character", weight: 34 },
  { id: "duhsasana", label: "Duḥśāsana", category: "character", weight: 32 },
  { id: "angada", label: "Aṅgada", category: "character", weight: 32 },
  { id: "ghatotkaca", label: "Ghaṭotkaca", category: "character", weight: 30 },
  { id: "shatrughna", label: "Śatrughna", category: "character", weight: 30 },

  // Scriptures
  { id: "bhagavad-gita", label: "Bhagavad Gītā", category: "scripture", weight: 95 },
  { id: "mahabharata", label: "Mahābhārata", category: "scripture", weight: 92 },
  { id: "ramayana", label: "Rāmāyaṇa", category: "scripture", weight: 89 },
  { id: "upanisad", label: "Upaniṣad", category: "scripture", weight: 87 },
  { id: "rg-veda", label: "Ṛg Veda", category: "scripture", weight: 79 },
  { id: "sruti", label: "Śruti", category: "scripture", weight: 73 },
  { id: "smrti", label: "Smṛti", category: "scripture", weight: 67 },
  { id: "puranas", label: "Purāṇas", category: "scripture", weight: 60 },
  { id: "darsana", label: "Darśana", category: "scripture", weight: 59 },
  { id: "yajur-veda", label: "Yajur Veda", category: "scripture", weight: 57 },
  { id: "sama-veda", label: "Sāma Veda", category: "scripture", weight: 56 },
  { id: "atharva-veda", label: "Atharva Veda", category: "scripture", weight: 45 },
  { id: "itihasa", label: "Itihāsa", category: "scripture", weight: 44 },
  { id: "agama", label: "Āgama", category: "scripture", weight: 39 },
  { id: "tantra", label: "Tantra", category: "scripture", weight: 37 },
  { id: "vedanga", label: "Vedāṅga", category: "scripture", weight: 35 },
  { id: "brahmana", label: "Brāhmaṇa", category: "scripture", weight: 33 },
  { id: "aranyaka", label: "Āraṇyaka", category: "scripture", weight: 31 },
  { id: "dharmasastra", label: "Dharmaśāstra", category: "scripture", weight: 30 },

  // Concepts
  { id: "dharma", label: "Dharma", category: "concept", weight: 99 },
  { id: "brahman", label: "Brahman", category: "concept", weight: 96 },
  { id: "atman", label: "Ātman", category: "concept", weight: 93 },
  { id: "karma", label: "Karma", category: "concept", weight: 90 },
  { id: "moksa", label: "Mokṣa", category: "concept", weight: 86 },
  { id: "om", label: "Oṃ", category: "concept", weight: 81 },
  { id: "maya", label: "Māyā", category: "concept", weight: 74 },
  { id: "jnana", label: "Jñāna", category: "concept", weight: 70 },
  { id: "samsara", label: "Saṃsāra", category: "concept", weight: 66 },
  { id: "ananda", label: "Ānanda", category: "concept", weight: 61 },
  { id: "satya", label: "Satya", category: "concept", weight: 54 },
  { id: "tapas", label: "Tapas", category: "concept", weight: 47 },
  { id: "avidya", label: "Avidyā", category: "concept", weight: 37 },
  { id: "yajna", label: "Yajña", category: "concept", weight: 35 },
  { id: "prana", label: "Prāṇa", category: "concept", weight: 33 },
  { id: "purusa", label: "Puruṣa", category: "concept", weight: 31 },
  { id: "prakrti", label: "Prakṛti", category: "concept", weight: 29 },
  { id: "neti-neti", label: "Neti Neti", category: "concept", weight: 25 },
  { id: "rta", label: "Ṛta", category: "concept", weight: 22 },
  { id: "panca-kosa", label: "Pañca Kośa", category: "concept", weight: 19 },
];
