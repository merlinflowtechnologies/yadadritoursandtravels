export interface PlaceOption {
  name: string;
  region: string;
  category:
    | "Temple / Pilgrimage"
    | "Hyderabad Area"
    | "Airport / Transit"
    | "City / Town"
    | "Hill / Nature";
}

export const curatedPlaces: PlaceOption[] = [
  // Yadadri & NH-163 / Nalgonda / Warangal Corridor (including Wa* places!)
  { name: "Yadagirigutta (Yadadri)", region: "Yadadri Bhuvanagiri, Telangana", category: "Temple / Pilgrimage" },
  { name: "Yadadri Sri Lakshmi Narasimha Swamy Temple", region: "Yadagirigutta, Telangana", category: "Temple / Pilgrimage" },
  { name: "Warangal", region: "Warangal, Telangana", category: "City / Town" },
  { name: "Wadepalli (Wadapally)", region: "Nalgonda, Telangana", category: "Temple / Pilgrimage" },
  { name: "Wangapalli", region: "Yadadri Bhuvanagiri, Telangana", category: "City / Town" },
  { name: "Wanaparthy", region: "Wanaparthy, Telangana", category: "City / Town" },
  { name: "Wargal Saraswati Temple", region: "Siddipet, Telangana", category: "Temple / Pilgrimage" },
  { name: "Wardhannapet", region: "Warangal, Telangana", category: "City / Town" },
  { name: "Wyra", region: "Khammam, Telangana", category: "City / Town" },
  { name: "Bhongir (Bhuvanagiri)", region: "Yadadri Bhuvanagiri, Telangana", category: "City / Town" },
  { name: "Swarnagiri Sri Venkateswara Temple", region: "Bhuvanagiri, Telangana", category: "Temple / Pilgrimage" },
  { name: "Surendrapuri Mythological Museum", region: "Yadagirigutta, Telangana", category: "Temple / Pilgrimage" },
  { name: "Aler", region: "Yadadri Bhuvanagiri, Telangana", category: "City / Town" },
  { name: "Bibinagar", region: "Yadadri Bhuvanagiri, Telangana", category: "City / Town" },
  { name: "Ghatkesar", region: "Medchal-Malkajgiri, Telangana", category: "City / Town" },
  { name: "Choutuppal", region: "Yadadri Bhuvanagiri, Telangana", category: "City / Town" },
  { name: "Jangaon", region: "Jangaon, Telangana", category: "City / Town" },
  { name: "Pembarthy", region: "Jangaon, Telangana", category: "City / Town" },
  { name: "Kazipet", region: "Hanamkonda, Telangana", category: "Airport / Transit" },
  { name: "Hanamkonda", region: "Hanamkonda, Telangana", category: "City / Town" },
  { name: "Ramappa Temple", region: "Mulugu, Telangana", category: "Temple / Pilgrimage" },
  { name: "Laknavaram Lake", region: "Mulugu, Telangana", category: "Hill / Nature" },
  { name: "Thousand Pillar Temple", region: "Hanamkonda, Telangana", category: "Temple / Pilgrimage" },
  { name: "Nalgonda", region: "Nalgonda, Telangana", category: "City / Town" },
  { name: "Suryapet", region: "Suryapet, Telangana", category: "City / Town" },
  { name: "Miryalaguda", region: "Nalgonda, Telangana", category: "City / Town" },
  { name: "Kodad", region: "Suryapet, Telangana", category: "City / Town" },
  { name: "Devarakonda", region: "Nalgonda, Telangana", category: "City / Town" },
  { name: "Nagarjuna Sagar", region: "Nalgonda, Telangana", category: "Hill / Nature" },

  // Major Hyderabad Pickups & Transit Hubs
  { name: "RGIA Shamshabad Airport", region: "Hyderabad, Telangana", category: "Airport / Transit" },
  { name: "Secunderabad Railway Station", region: "Secunderabad, Telangana", category: "Airport / Transit" },
  { name: "Kacheguda Railway Station", region: "Hyderabad, Telangana", category: "Airport / Transit" },
  { name: "Nampally Railway Station", region: "Hyderabad, Telangana", category: "Airport / Transit" },
  { name: "MGBS Imlibun Bus Station", region: "Hyderabad, Telangana", category: "Airport / Transit" },
  { name: "JBS Jubilee Bus Station", region: "Secunderabad, Telangana", category: "Airport / Transit" },
  { name: "Hyderabad", region: "Telangana", category: "City / Town" },
  { name: "Uppal X Roads", region: "Hyderabad, Telangana", category: "Hyderabad Area" },
  { name: "LB Nagar", region: "Hyderabad, Telangana", category: "Hyderabad Area" },
  { name: "Dilsukhnagar", region: "Hyderabad, Telangana", category: "Hyderabad Area" },
  { name: "Habsiguda", region: "Hyderabad, Telangana", category: "Hyderabad Area" },
  { name: "Tarnaka", region: "Hyderabad, Telangana", category: "Hyderabad Area" },
  { name: "Nagole", region: "Hyderabad, Telangana", category: "Hyderabad Area" },
  { name: "Vanasthalipuram", region: "Hyderabad, Telangana", category: "Hyderabad Area" },
  { name: "Hayathnagar", region: "Hyderabad, Telangana", category: "Hyderabad Area" },
  { name: "Ramoji Film City", region: "Hyderabad, Telangana", category: "City / Town" },
  { name: "Charminar", region: "Old City, Hyderabad", category: "City / Town" },
  { name: "Golconda Fort", region: "Hyderabad, Telangana", category: "City / Town" },
  { name: "Birla Mandir", region: "Hyderabad, Telangana", category: "Temple / Pilgrimage" },
  { name: "Banjara Hills", region: "Hyderabad, Telangana", category: "Hyderabad Area" },
  { name: "Jubilee Hills", region: "Hyderabad, Telangana", category: "Hyderabad Area" },
  { name: "Madhapur", region: "Hyderabad, Telangana", category: "Hyderabad Area" },
  { name: "HITEC City", region: "Hyderabad, Telangana", category: "Hyderabad Area" },
  { name: "Gachibowli", region: "Hyderabad, Telangana", category: "Hyderabad Area" },
  { name: "Kondapur", region: "Hyderabad, Telangana", category: "Hyderabad Area" },
  { name: "Financial District / Nanakramguda", region: "Hyderabad, Telangana", category: "Hyderabad Area" },
  { name: "Kokapet", region: "Hyderabad, Telangana", category: "Hyderabad Area" },
  { name: "Manikonda", region: "Hyderabad, Telangana", category: "Hyderabad Area" },
  { name: "Miyapur", region: "Hyderabad, Telangana", category: "Hyderabad Area" },
  { name: "Kukatpally (KPHB)", region: "Hyderabad, Telangana", category: "Hyderabad Area" },
  { name: "Ameerpet", region: "Hyderabad, Telangana", category: "Hyderabad Area" },
  { name: "Begumpet", region: "Hyderabad, Telangana", category: "Hyderabad Area" },
  { name: "Panjagutta", region: "Hyderabad, Telangana", category: "Hyderabad Area" },
  { name: "Somajiguda", region: "Hyderabad, Telangana", category: "Hyderabad Area" },
  { name: "Mehdipatnam", region: "Hyderabad, Telangana", category: "Hyderabad Area" },
  { name: "Attapur", region: "Hyderabad, Telangana", category: "Hyderabad Area" },
  { name: "Shamshabad", region: "Hyderabad, Telangana", category: "Hyderabad Area" },
  { name: "Kompally", region: "Hyderabad, Telangana", category: "Hyderabad Area" },
  { name: "Medchal", region: "Medchal-Malkajgiri, Telangana", category: "Hyderabad Area" },
  { name: "Shamirpet", region: "Medchal-Malkajgiri, Telangana", category: "Hyderabad Area" },
  { name: "Sainikpuri", region: "Secunderabad, Telangana", category: "Hyderabad Area" },
  { name: "ECIL X Roads", region: "Secunderabad, Telangana", category: "Hyderabad Area" },
  { name: "Bowenpally", region: "Secunderabad, Telangana", category: "Hyderabad Area" },
  { name: "Patancheru", region: "Sangareddy, Telangana", category: "Hyderabad Area" },
  { name: "Chilkur Balaji Temple", region: "Moinabad, Hyderabad", category: "Temple / Pilgrimage" },
  { name: "Keesaragutta Temple", region: "Medchal-Malkajgiri, Telangana", category: "Temple / Pilgrimage" },
  { name: "Sanghi Temple", region: "Sanghi Nagar, Hyderabad", category: "Temple / Pilgrimage" },

  // Telangana & AP Pilgrimages & Districts
  { name: "Srisailam", region: "Nandyal, Andhra Pradesh", category: "Temple / Pilgrimage" },
  { name: "Mallela Theertham", region: "Nagarkurnool, Telangana", category: "Hill / Nature" },
  { name: "Bhadrachalam", region: "Bhadradri Kothagudem, Telangana", category: "Temple / Pilgrimage" },
  { name: "Parnasala", region: "Bhadradri Kothagudem, Telangana", category: "Temple / Pilgrimage" },
  { name: "Khammam", region: "Khammam, Telangana", category: "City / Town" },
  { name: "Kothagudem", region: "Bhadradri Kothagudem, Telangana", category: "City / Town" },
  { name: "Mahabubabad", region: "Mahabubabad, Telangana", category: "City / Town" },
  { name: "Karimnagar", region: "Karimnagar, Telangana", category: "City / Town" },
  { name: "Vemulawada", region: "Rajanna Sircilla, Telangana", category: "Temple / Pilgrimage" },
  { name: "Kondagattu Anjaneya Swamy Temple", region: "Jagtial, Telangana", category: "Temple / Pilgrimage" },
  { name: "Dharmapuri", region: "Jagtial, Telangana", category: "Temple / Pilgrimage" },
  { name: "Kaleshwaram", region: "Jayashankar Bhupalpally, Telangana", category: "Temple / Pilgrimage" },
  { name: "Basara Saraswati Temple", region: "Nirmal, Telangana", category: "Temple / Pilgrimage" },
  { name: "Nizamabad", region: "Nizamabad, Telangana", category: "City / Town" },
  { name: "Kamareddy", region: "Kamareddy, Telangana", category: "City / Town" },
  { name: "Siddipet", region: "Siddipet, Telangana", category: "City / Town" },
  { name: "Medak", region: "Medak, Telangana", category: "City / Town" },
  { name: "Sangareddy", region: "Sangareddy, Telangana", category: "City / Town" },
  { name: "Zaheerabad", region: "Sangareddy, Telangana", category: "City / Town" },
  { name: "Vikarabad", region: "Vikarabad, Telangana", category: "Hill / Nature" },
  { name: "Ananthagiri Hills", region: "Vikarabad, Telangana", category: "Hill / Nature" },
  { name: "Mahabubnagar", region: "Mahabubnagar, Telangana", category: "City / Town" },
  { name: "Alampur Jogulamba Temple", region: "Jogulamba Gadwal, Telangana", category: "Temple / Pilgrimage" },
  { name: "Gadwal", region: "Jogulamba Gadwal, Telangana", category: "City / Town" },
  { name: "Adilabad", region: "Adilabad, Telangana", category: "City / Town" },
  { name: "Nirmal", region: "Nirmal, Telangana", category: "City / Town" },
  { name: "Mancherial", region: "Mancherial, Telangana", category: "City / Town" },

  // Major Intercity & National Pilgrimage Destinations
  { name: "Tirupati", region: "Andhra Pradesh", category: "Temple / Pilgrimage" },
  { name: "Tirumala", region: "Tirupati, Andhra Pradesh", category: "Temple / Pilgrimage" },
  { name: "Kanipakam", region: "Chittoor, Andhra Pradesh", category: "Temple / Pilgrimage" },
  { name: "Srikalahasti", region: "Tirupati, Andhra Pradesh", category: "Temple / Pilgrimage" },
  { name: "Vijayawada", region: "NTR Dist., Andhra Pradesh", category: "City / Town" },
  { name: "Kanaka Durga Temple", region: "Vijayawada, Andhra Pradesh", category: "Temple / Pilgrimage" },
  { name: "Guntur", region: "Guntur, Andhra Pradesh", category: "City / Town" },
  { name: "Amaravati", region: "Andhra Pradesh", category: "City / Town" },
  { name: "Rajahmundry", region: "East Godavari, Andhra Pradesh", category: "City / Town" },
  { name: "Annavaram", region: "Kakinada, Andhra Pradesh", category: "Temple / Pilgrimage" },
  { name: "Simhachalam", region: "Visakhapatnam, Andhra Pradesh", category: "Temple / Pilgrimage" },
  { name: "Visakhapatnam", region: "Andhra Pradesh", category: "City / Town" },
  { name: "Araku Valley", region: "Visakhapatnam, Andhra Pradesh", category: "Hill / Nature" },
  { name: "Kakinada", region: "Andhra Pradesh", category: "City / Town" },
  { name: "Nellore", region: "Andhra Pradesh", category: "City / Town" },
  { name: "Ongole", region: "Prakasam, Andhra Pradesh", category: "City / Town" },
  { name: "Kurnool", region: "Andhra Pradesh", category: "City / Town" },
  { name: "Mantralayam", region: "Kurnool, Andhra Pradesh", category: "Temple / Pilgrimage" },
  { name: "Mahanandi", region: "Nandyal, Andhra Pradesh", category: "Temple / Pilgrimage" },
  { name: "Ahobilam", region: "Nandyal, Andhra Pradesh", category: "Temple / Pilgrimage" },
  { name: "Puttaparthi", region: "Sri Sathya Sai, Andhra Pradesh", category: "Temple / Pilgrimage" },
  { name: "Lepakshi", region: "Andhra Pradesh", category: "Temple / Pilgrimage" },
  { name: "Shirdi", region: "Ahilyanagar, Maharashtra", category: "Temple / Pilgrimage" },
  { name: "Shani Shingnapur", region: "Maharashtra", category: "Temple / Pilgrimage" },
  { name: "Nashik", region: "Maharashtra", category: "City / Town" },
  { name: "Trimbakeshwar", region: "Nashik, Maharashtra", category: "Temple / Pilgrimage" },
  { name: "Pune", region: "Maharashtra", category: "City / Town" },
  { name: "Lonavala", region: "Pune, Maharashtra", category: "Hill / Nature" },
  { name: "Mumbai", region: "Maharashtra", category: "City / Town" },
  { name: "Kolhapur", region: "Maharashtra", category: "Temple / Pilgrimage" },
  { name: "Nagpur", region: "Maharashtra", category: "City / Town" },
  { name: "Bangalore (Bengaluru)", region: "Karnataka", category: "City / Town" },
  { name: "Mysuru (Mysore)", region: "Karnataka", category: "City / Town" },
  { name: "Coorg (Madikeri)", region: "Karnataka", category: "Hill / Nature" },
  { name: "Hampi", region: "Vijayanagara, Karnataka", category: "City / Town" },
  { name: "Chennai", region: "Tamil Nadu", category: "City / Town" },
  { name: "Mahabalipuram", region: "Tamil Nadu", category: "City / Town" },
  { name: "Kanchipuram", region: "Tamil Nadu", category: "Temple / Pilgrimage" },
  { name: "Vellore Golden Temple", region: "Tamil Nadu", category: "Temple / Pilgrimage" },
  { name: "Madurai", region: "Tamil Nadu", category: "Temple / Pilgrimage" },
  { name: "Rameswaram", region: "Tamil Nadu", category: "Temple / Pilgrimage" },
  { name: "Ooty", region: "Nilgiris, Tamil Nadu", category: "Hill / Nature" },
  { name: "Sabarimala", region: "Pathanamthitta, Kerala", category: "Temple / Pilgrimage" },
  { name: "Munnar", region: "Idukki, Kerala", category: "Hill / Nature" },
  { name: "Kochi", region: "Kerala", category: "City / Town" },
  { name: "Goa", region: "Goa", category: "Hill / Nature" },
];

export function matchCuratedPlaces(query: string, limit = 8): PlaceOption[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return curatedPlaces.slice(0, limit);
  }

  const startsWithMatches: PlaceOption[] = [];
  const wordStartMatches: PlaceOption[] = [];
  const containsMatches: PlaceOption[] = [];

  for (const place of curatedPlaces) {
    const nameLower = place.name.toLowerCase();
    const regionLower = place.region.toLowerCase();
    const words = nameLower.split(/[\s()/-]+/);

    if (nameLower.startsWith(normalized)) {
      startsWithMatches.push(place);
    } else if (words.some((w) => w.startsWith(normalized))) {
      wordStartMatches.push(place);
    } else if (
      nameLower.includes(normalized) ||
      regionLower.includes(normalized)
    ) {
      containsMatches.push(place);
    }
  }

  return [...startsWithMatches, ...wordStartMatches, ...containsMatches].slice(
    0,
    limit
  );
}
