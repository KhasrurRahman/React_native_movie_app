import { ActivityIndicator, FlatList, Image, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { images } from '@/constants/images'
import { fetchMovie } from '@/services/api'
import useFetch from '@/services/useFetch'
import MovieCard from '@/components/MoviesCard'
import { icons } from '@/constants/icons'
import SearchBar from '@/components/searchBar'

const Search = () => {
    const [searchquery, setSearchQuery] = useState('');

    const { data: movies, loading: moviesLoading, error: moviesErros, refetch, reset } = useFetch(() => fetchMovie({
        query: searchquery,
    }), false)

    useEffect(() => {
        const timeoutId = setTimeout(async () => {
            if (searchquery.trim()) {
                await refetch();
            } else {
                reset();
            }
        }, 500);

        return () => clearTimeout(timeoutId);
    }, [searchquery])

    return (
        <View className='flex-1 bg-primary'>
            <Image source={images.bg} className='flex-1 absolute w-full z-0' resizeMode='cover' />

            <FlatList
                data={movies}
                renderItem={({ item }) => (<MovieCard {...item} />)}
                keyExtractor={(item) => item.id.toString()}
                numColumns={3}
                columnWrapperStyle={{
                    justifyContent: 'flex-start',
                    gap: 20,
                    paddingRight: 5
                }}
                contentContainerStyle={{
                    paddingBottom: 100
                }}

                ListHeaderComponent={
                    <>
                        <View className='w-full flex-row justify-center mt-20 items-center'>
                            <Image source={icons.logo} className='w-12 h-10' />
                        </View>

                        <View className='my-5'>
                            <SearchBar placeholder='Search for A Movie' value={searchquery} onChangeText={(text: string) => setSearchQuery(text)} />
                        </View>

                        {moviesLoading && (
                            <ActivityIndicator size='large' color='#0000ff' className="my-3" />
                        )}
                        {moviesErros && (
                            <Text className='text-red-500 text-center'>Error: {moviesErros?.message}</Text>
                        )}
                        {!moviesLoading && !moviesErros && searchquery.trim() && movies?.length > 0 &&
                            (
                                <Text className='text-xl text-white font-bold'>
                                    Search Results for: {' '}
                                    <Text className='text-accent'>{searchquery}</Text>
                                </Text>
                            )}

                    </>
                }

                ListEmptyComponent={
                    !moviesLoading && !moviesErros ? (
                        <View className='mt-10 px-5'>
                            <Text className='text-center text-gray-500'>
                                {searchquery.trim() ? 'No results found' : 'Search for a movie'}
                            </Text>
                        </View>
                    ) : null
                }
            />
        </View>
    )
}

export default Search
const styles = StyleSheet.create({})