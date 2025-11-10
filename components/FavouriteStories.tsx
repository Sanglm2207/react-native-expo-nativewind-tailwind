import { Feather } from '@expo/vector-icons';
import { ImageBackground } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import { NativeScrollEvent, NativeSyntheticEvent, ScrollView, Text, View } from 'react-native';

export type FavouriteStory = {
    id: string;
    name: string;
    avatar: string;
};

const StoryCard = ({ item }: { item: FavouriteStory }) => (
    <View className="w-[95px] h-[140px] mr-3">
        <ImageBackground
            source={{ uri: item.avatar }}
            className="w-full h-full rounded-3xl overflow-hidden justify-end"
            contentFit="cover"
        >
            {/* Lớp gradient đen mờ từ dưới lên để làm nổi bật text */}
            <LinearGradient
                colors={['transparent', 'rgba(0,0,0,0.8)']}
                className="absolute inset-0"
            />
            <View className="p-3">
                <Text className="text-white font-bold text-sm" numberOfLines={2}>{item.name}</Text>
                <View className="self-start mt-2 bg-white/20 p-1 rounded-full">
                    <Feather name="heart" size={16} color="white" />
                </View>
            </View>
        </ImageBackground>
    </View>
);

// Component chính chứa ScrollView và thanh phân trang
const FavouriteStories = ({ stories }: { stories: FavouriteStory[] }) => {
    const [activeIndex, setActiveIndex] = useState(0);

    const cardWidth = 95 + 12; // 95px width + 12px margin-right

    const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
        const scrollPosition = event.nativeEvent.contentOffset.x;
        const index = Math.round(scrollPosition / cardWidth);
        setActiveIndex(index);
    };

    return (
        <View className="h-[150px]">
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                onScroll={handleScroll}
                scrollEventThrottle={16} // Giúp onScroll mượt hơn
                // Các props sau giúp scroll mượt và dừng đúng vị trí card
                decelerationRate="fast"
                snapToInterval={cardWidth}
                snapToAlignment="start"
                contentContainerStyle={{ paddingVertical: 4 }}
            >
                <View className="flex-row" style={{ paddingHorizontal: 16 }}>
                    {stories.map(item => (
                        <StoryCard key={item.id} item={item} />
                    ))}
                </View>
            </ScrollView>

            {/* Thanh phân trang (Pagination Dots) */}
            <View className="flex-row justify-center items-center mt-3">
                {stories.map((_, index) => (
                    <View
                        key={index}
                        className={`h-1.5 w-1.5 rounded-full mx-1 ${activeIndex === index ? 'bg-white' : 'bg-white/30'
                            }`}
                    />
                ))}
            </View>
        </View>
    );
};

export default FavouriteStories;