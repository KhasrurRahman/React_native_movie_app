import { Link, useRouter } from "expo-router";
import "../../app/global.css"
import { ActivityIndicator, FlatList, Image, ScrollView, Text, View } from "react-native";
import { images } from "@/constants/images";
import { icons } from "@/constants/icons";
import SearchBar from "@/components/searchBar";
import useFetch from "@/services/useFetch";
import { fetchMovie } from "@/services/api";
import MovieCard from "@/components/MoviesCard";

export default function App() {
  const router = useRouter();

  const { data: movies, loading: moviesLoading, error: moviesErros } = useFetch(() => fetchMovie({
    query: '',
  }))

  return (
    <View className="flex-1 bg-primary">
      <Image source={images.bg} className="absolute w-full z-0" />

      <ScrollView className="flex-1 px-5" showsVerticalScrollIndicator={false} contentContainerStyle={{ minHeight: '100%', paddingBottom: 10 }}>
        <Image source={icons.logo} className="w-12 h-10 mt-20 mb-5 mx-auto" />

        {moviesLoading ? (
          <ActivityIndicator size='large' color='#0000ff' className="mt-10 self-center" />
        ) : moviesErros ? <Text className="text-white">Error: {moviesErros?.message}</Text> :
          <View>
            <SearchBar
              onPress={() => router.push("/search")}
              placeholder="Search for A Movie"
            />

            <>

              <Text className="text-lg text-white font-bold mt-5 mb-3">latest Movie</Text>

              <FlatList
                data={movies}
                renderItem={({ item }) => (
                  <MovieCard 
                    {...item}
                  />
                )}
                scrollEnabled={false}
                keyExtractor={(item)=>item.id.toString()}
                numColumns={3}
                columnWrapperStyle={{
                  justifyContent:'flex-start',
                  gap:20,
                  paddingRight:5
                }}
                className="mt-2 pb-32"
                nestedScrollEnabled={false}
              />

            </>
          </View>
        }


      </ScrollView>
    </View>
  );
}