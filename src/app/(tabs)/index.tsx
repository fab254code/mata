import MenuToggle from '@/components/menu-toggle';
import { CATEGORIES, HERO_SLIDES, MOCK_PRODUCTS } from '@/mockData';
import { LinearGradient } from 'expo-linear-gradient';
import { Heart, Search, SlidersHorizontal, Sparkles } from 'lucide-react-native';
import { MotiView } from 'moti';
import { useMemo, useRef, useState } from 'react';
import {
    FlatList,
    Image,
    Pressable,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    useWindowDimensions,
    View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const PRODUCT_CARD_WIDTH_FACTOR = 0.46;

export default function HomePage() {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const heroHeight = height;
  const HORIZONTAL_GAP = 12;
  const productCardWidth = (width - insets.left - insets.right - 40 - HORIZONTAL_GAP) / 2;

  const [activeFilter, setActiveFilter] = useState('All');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [activeSlide, setActiveSlide] = useState(0);

  const filteredProducts = useMemo(
    () =>
      MOCK_PRODUCTS.filter((product) => {
        if (activeFilter === 'All') return true;
        if (activeFilter === 'Fashion' || activeFilter === 'Beauty') {
          return product.category === activeFilter;
        }
        return product.target === activeFilter;
      }),
    [activeFilter]
  );

  const onViewRef = useRef(({ viewableItems }: { viewableItems: { index: number | null }[] }) => {
    if (viewableItems.length && viewableItems[0].index !== null) {
      setActiveSlide(viewableItems[0].index ?? 0);
    }
  });

  const viewConfigRef = useRef({ viewAreaCoveragePercentThreshold: 70 });

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]
    );
  };

  return (
    <View style={[styles.container, { paddingLeft: insets.left, paddingRight: insets.right }]}> 
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      {/* Floating search button: fixed to screen and respects safe area */}
      <View style={[styles.floatingTopRow, { top: insets.top + 10 }]}> 
        <MenuToggle style={{ flex: 1, alignItems: 'flex-start' }} />
        <Pressable style={styles.searchBubble}>
          <Search color="#FFF" size={20} />
        </Pressable>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{ flex: 1 }}
        contentInsetAdjustmentBehavior="never"
        contentContainerStyle={{ flexGrow: 1, paddingTop: 0, paddingBottom: insets.bottom + 20 }}
      >

        {/* 🔥 FULLSCREEN HERO */}
        <View style={{ height: heroHeight, marginTop: -insets.top }}>
          <FlatList
            data={HERO_SLIDES}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            snapToInterval={width}
            decelerationRate="fast"
            keyExtractor={(item) => item.id}
            onViewableItemsChanged={onViewRef.current}
            viewabilityConfig={viewConfigRef.current}
            renderItem={({ item, index }) => (
              <View style={{ width, height: heroHeight }}>

                {/* 🔥 PARALLAX IMAGE */}
                <MotiView
                  animate={{ translateX: activeSlide === index ? 0 : -40 }}
                  transition={{ type: 'timing', duration: 600 }}
                  style={{ width: '110%', height: '100%' }}
                >
                  <Image
                    source={{ uri: item.image }}
                    style={styles.heroImage}
                    resizeMode="cover"
                  />
                </MotiView>

                {/* 🔥 GRADIENT OVERLAY */}
                <LinearGradient
                  colors={[
                    'rgba(0,0,0,0.7)',
                    'rgba(0,0,0,0.2)',
                    'rgba(0,0,0,0.85)'
                  ]}
                  locations={[0, 0.5, 1]}
                  style={StyleSheet.absoluteFill}
                />

                {/* Top bar removed from slides — search button now floats above content */}

                {/* 🔥 TEXT CONTENT */}
                <MotiView
                  from={{ opacity: 0, translateY: 40 }}
                  animate={{ opacity: 1, translateY: 0 }}
                  transition={{ delay: 200 }}
                  style={styles.heroTextBlock}
                >
                  <View style={styles.heroBadgeRow}>
                    <Sparkles color="#D946EF" size={14} />
                    <Text style={styles.heroBadgeText}>Fresh Arrivals</Text>
                  </View>

                  <Text style={styles.heroTitle}>{item.title}</Text>
                  <Text style={styles.heroSubtitle}>{item.subtitle}</Text>

                  <Pressable style={styles.heroActionButton}>
                    <Text style={styles.heroActionText}>View collection</Text>
                  </Pressable>
                </MotiView>
              </View>
            )}
          />

          {/* 🔥 DOT INDICATOR */}
          <View style={styles.dotRow}>
            {HERO_SLIDES.map((_, index) => (
              <View
                key={index}
                style={[styles.dot, activeSlide === index && styles.activeDot]}
              />
            ))}
          </View>
        </View>

        {/* 🔥 FILTER SECTION */}
        <View style={styles.filterSection}>
          <View style={styles.filterHeader}>
            <Text style={styles.sectionTitle}>Explore collections</Text>
            <SlidersHorizontal color="#8B5CF6" size={18} />
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {CATEGORIES.map((cat) => {
              const isActive = activeFilter === cat;
              return (
                <Pressable key={cat} onPress={() => setActiveFilter(cat)}>
                  <MotiView
                    animate={{
                      scale: isActive ? 1.05 : 1,
                      backgroundColor: isActive
                        ? 'rgba(139,92,246,0.22)'
                        : 'rgba(255,255,255,0.06)',
                    }}
                    style={styles.filterBubble}
                  >
                    <Text style={[styles.filterText, isActive && { color: '#FFF' }]}>
                      {cat}
                    </Text>
                  </MotiView>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        {/* 🔥 PRODUCT GRID */}
        <View style={styles.gridContainer}>
          {filteredProducts.map((product, index) => (
            <MotiView
              key={product.id}
              from={{ opacity: 0, translateY: 30 }}
              animate={{ opacity: 1, translateY: 0 }}
              transition={{ delay: index * 70 }}
              style={[styles.productCard, { width: productCardWidth, marginRight: index % 2 === 0 ? HORIZONTAL_GAP : 0 }]}
            >
              <Image source={{ uri: product.image }} style={styles.productImage} />

              <Pressable
                onPress={() => toggleFavorite(product.id)}
                style={styles.favoriteButton}
              >
                <Heart
                  color={favorites.includes(product.id) ? '#D946EF' : '#FFF'}
                  fill={favorites.includes(product.id) ? '#D946EF' : 'transparent'}
                  size={16}
                />
              </Pressable>

              <View style={styles.productDetails}>
                <Text style={styles.productTitle}>{product.title}</Text>
                <Text style={styles.productPrice}>${product.price}</Text>
              </View>
            </MotiView>
          ))}
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0A15',
  },

  heroImage: {
    width: '100%',
    height: '100%',
  },

  heroTopRow: {
    position: 'absolute',
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },

  searchBubble: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,0.12)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
  },

  heroTextBlock: {
    position: 'absolute',
    bottom: 80,
    left: 24,
    right: 24,
  },

  heroBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },

  heroBadgeText: {
    color: '#D946EF',
    marginLeft: 6,
    fontWeight: '700',
  },

  heroTitle: {
    color: '#FFF',
    fontSize: 44,
    fontWeight: '900',
    marginBottom: 10,
  },

  heroSubtitle: {
    color: '#CBD5E1',
    marginBottom: 20,
  },

  heroActionButton: {
    backgroundColor: '#FFF',
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },

  heroActionText: {
    fontWeight: '800',
    color: '#000',
  },

  dotRow: {
    position: 'absolute',
    bottom: 30,
    alignSelf: 'center',
    flexDirection: 'row',
  },

  floatingTopRow: {
    position: 'absolute',
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    zIndex: 20,
    elevation: 20,
  },

  dot: {
    width: 8,
    height: 8,
    backgroundColor: 'rgba(255,255,255,0.3)',
    marginHorizontal: 4,
    borderRadius: 4,
  },

  activeDot: {
    width: 20,
    backgroundColor: '#D946EF',
  },

  filterSection: {
    padding: 20,
  },

  filterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  sectionTitle: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '800',
  },

  filterBubble: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 10,
    backgroundColor: 'rgba(255,255,255,0.06)',
  },

  filterText: {
    color: '#AAA',
    fontWeight: '700',
  },

  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    padding: 20,
  },

  productCard: {
    backgroundColor: '#111',
    borderRadius: 20,
    marginBottom: 16,
    marginRight: 12,
    overflow: 'hidden',
  },

  productImage: {
    width: '100%',
    height: 180,
  },

  favoriteButton: {
    position: 'absolute',
    top: 10,
    right: 10,
  },

  productDetails: {
    padding: 12,
  },

  productTitle: {
    color: '#FFF',
    fontWeight: '700',
  },

  productPrice: {
    color: '#D946EF',
    marginTop: 4,
  },
});