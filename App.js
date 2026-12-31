import { View, Text, Image, FlatList, StyleSheet } from "react-native";

const songs = [
  {
    id: 1,
    title: "Blinding Lights",
    artist: "The Weeknd",
    album: "After Hours",
    genre: "Pop",
    duration: "3:20",
    releaseYear: 2019,
    isFavorite: true,
    img: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/2b/b9/fe/2bb9fef5-d7f3-8345-25a9-db0e79fde4e4/20UMGIM11048.rgb.jpg/300x300bb.jpg",
  },
  {
    id: 2,
    title: "Lose Yourself",
    artist: "Eminem",
    album: "8 Mile",
    genre: "Hip-Hop",
    duration: "5:26",
    releaseYear: 2002,
    isFavorite: false,
    img: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/08/23/fc/0823fcd9-cb44-695b-32bf-b3bf51d9f800/00606949351229.rgb.jpg/300x300bb.jpg",
  },
  {
    id: 3,
    title: "Numb",
    artist: "Linkin Park",
    album: "Meteora",
    genre: "Rock",
    duration: "3:07",
    releaseYear: 2003,
    isFavorite: true,
    img: "https://is1-ssl.mzstatic.com/image/thumb/Features125/v4/dd/7d/72/dd7d7259-d27f-5b3e-ce64-9e304d2cb40f/dj.rxzrauer.jpg/300x300bb.jpg",
  },
  {
    id: 4,
    title: "Shape of You",
    artist: "Ed Sheeran",
    album: "Divide",
    genre: "Pop",
    duration: "3:53",
    releaseYear: 2017,
    isFavorite: false,
    img: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/15/e6/e8/15e6e8a4-4190-6a8b-86c3-ab4a51b88288/190295851286.jpg/300x300bb.jpg",
  },
  {
    id: 5,
    title: "Believer",
    artist: "Imagine Dragons",
    album: "Evolve",
    genre: "Rock",
    duration: "3:24",
    releaseYear: 2017,
    isFavorite: true,
    img: "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/11/7a/b8/117ab805-6811-8929-18b9-0fad7baf0c25/17UMGIM98210.rgb.jpg/300x300bb.jpg",
  },
  {
    id: 6,
    title: "Starboy",
    artist: "The Weeknd",
    album: "Starboy",
    genre: "Pop",
    duration: "3:50",
    releaseYear: 2016,
    isFavorite: false,
    img: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/b5/92/bb/b592bb72-52e3-e756-9b26-9f56d08f47ab/16UMGIM67864.rgb.jpg/300x300bb.jpg",
  },
  {
    id: 7,
    title: "Mockingbird",
    artist: "Eminem",
    album: "Encore",
    genre: "Hip-Hop",
    duration: "4:10",
    releaseYear: 2004,
    isFavorite: true,
    img: "https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/f6/1c/ab/f61cabb0-9159-2a15-db37-09d8e77e971c/00602567834403.rgb.jpg/300x300bb.jpg",
  },
  {
    id: 8,
    title: "Yellow",
    artist: "Coldplay",
    album: "Parachutes",
    genre: "Alternative Rock",
    duration: "4:29",
    releaseYear: 2000,
    isFavorite: false,
    img: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f5/93/8c/f5938c49-964c-31d1-4b33-78b634f71fb7/190295978075.jpg/300x300bb.jpg",
  },
  // დამატებული სიმღერები
  {
    id: 9,
    title: "Bohemian Rhapsody",
    artist: "Queen",
    album: "A Night at the Opera",
    genre: "Rock",
    duration: "5:55",
    releaseYear: 1975,
    isFavorite: true,
    img: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/dd/86/92/dd86925d-484d-8ee7-3985-ef3264214269/602527644264.jpg/300x300bb.jpg",
  },
  {
    id: 10,
    title: "Billie Jean",
    artist: "Michael Jackson",
    album: "Thriller",
    genre: "Pop",
    duration: "4:54",
    releaseYear: 1982,
    isFavorite: false,
    img: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/32/4f/fd/324ffda2-9e51-8f6a-0c2d-c6fd2b41ac55/074643811224.jpg/300x300bb.jpg",
  },
];

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>🎵 Music Playlist</Text>
      <FlatList
        data={songs}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.img }} style={styles.image} />
            <View style={styles.info}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.text}>შემსრულებელი: {item.artist}</Text>
              <Text style={styles.text}>ალბომი: {item.album}</Text>
              <Text style={styles.text}>ჟანრი: {item.genre}</Text>
              <Text style={styles.text}>ხანგრძლივობა: {item.duration}</Text>
              <Text style={styles.text}>გამოშვების წელი: {item.releaseYear}</Text>
              <Text style={styles.text}>
                {item.isFavorite ? "❤️ საყვარელი" : "🤍 არ არის საყვარელი"}
              </Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    paddingTop: 50,
    paddingHorizontal: 16,
  },
  header: {
    color: "#FFFFFF",
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 16,
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#1E1E1E",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 8,
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 4,
  },
  text: {
    color: "#B3B3B3",
    fontSize: 14,
  },
});
