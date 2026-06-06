import { StatusBar } from 'expo-status-bar';
import { Heart, Search, ShoppingBag, SlidersHorizontal, Sparkles } from 'lucide-react-native';
import { MotiView } from 'moti';
import { useState } from 'react';
import { Dimensions, FlatList, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { CATEGORIES, HERO_SLIDES, MOCK_PRODUCTS } from '../../src/mockData';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.43;

export default function HomeScreen() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [favorites, setFavorites] = useState<string[]>([]);

  const filteredProducts = MOCK_PRODUCTS.filter((product) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Fashion' || activeFilter === 'Beauty') {
      return product.category === activeFilter;
    }
    return product.target === activeFilter;
  });

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(favId => favId !== id) : [...prev, id]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      {/* HEADER */}
      <View style={styles.header}>
        <MotiView 
          from={{ opacity: 0, translateY: -15 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 600 }}
        >
          <Text style={styles.brandText}>MATA<Text style={styles.brandDot}>.</Text></Text>
        </MotiView>
        <View style={styles.headerIcons}>
          <Pressable style={styles.iconButton}>
            <Search color="#FFF" size={20} />
          </Pressable>
          <Pressable style={styles.iconButton}>
            <ShoppingBag color="#D946EF" size={20} />
            <View style={styles.badge} />
          </Pressable>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollPadding}>
        
        {/* HERO CAROUSEL */}
        <View style={styles.heroContainer}>
          <FlatList
            data={HERO_SLIDES}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.heroSlide}>
                <Image source={{ uri: item.image }} style={styles.heroImage} />
                <View style={styles.gradientOverlay} />
                
                <View style={styles.heroContent}>
                  <MotiView
                    from={{ opacity: 0, translateX: -30 }}
                    animate={{ opacity: 1, translateX: 0 }}
                    transition={{ type: 'spring', delay: 150 }}
                  >
                    <View style={styles.tagRow}>
                      <Sparkles color="#D946EF" size={14} fill="#D946EF" />
                      <Text style={styles.heroTag}>NEW DROP</Text>
                    </View>
                    <Text style={styles.heroTitle}>{item.title}</Text>
                    <Text style={styles.heroSubtitle}>{item.subtitle}</Text>
                  </MotiView>

                  <MotiView
                    from={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', delay: 300 }}
                  >
                    <Pressable style={({ pressed }) => [
                      styles.heroButton,
                      { transform: [{ scale: pressed ? 0.95 : 1 }] }
                    ]}>
                      <Text style={styles.heroButtonText}>Shop Now</Text>
                    </Pressable>
                  </MotiView>
                </View>
              </View>
            )}
          />
        </View>

        {/* SMART FILTERS */}
        <View style={styles.filterSection}>
          <View style={styles.filterHeader}>
            <Text style={styles.sectionTitle}>Collections</Text>
            <SlidersHorizontal color="#6366F1" size={18} />
          </View>
          
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {CATEGORIES.map((cat) => {
              const isActive = activeFilter === cat;
              return (
                <Pressable key={cat} onPress={() => setActiveFilter(cat)} style={styles.filterGap}>
                  <MotiView
                    animate={{
                      backgroundColor: isActive ? '#D946EF' : '#1E1B4B',
                      scale: isActive ? 1.04 : 1
                    }}
                    transition={{ type: 'timing', duration: 150 }}
                    style={styles.filterBubble}
                  >
                    <Text style={[styles.filterText, isActive && styles.activeFilterText]}>{cat}</Text>
                  </MotiView>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        {/* PRODUCT GRID */}
        <View style={styles.gridContainer}>
          {filteredProducts.map((product, index) => (
            <MotiView
              key={product.id}
              from={{ opacity: 0, translateY: 20 }}
              animate={{ opacity: 1, translateY: 0 }}
              transition={{ type: 'spring', delay: index * 80 }}
              style={styles.productCard}
            >
              <View style={styles.imageWrapper}>
                <Image source={{ uri: product.image }} style={styles.productImage} />
                <View style={styles.productTagBadge}>
                  <Text style={styles.productTagText}>{product.tag}</Text>
                </View>
                <Pressable onPress={() => toggleFavorite(product.id)} style={styles.favoriteButton}>
                  <Heart 
                    color={favorites.includes(product.id) ? '#D946EF' : '#FFF'} 
                    fill={favorites.includes(product.id) ? '#D946EF' : 'transparent'} 
                    size={16} 
                  />
                </Pressable>
              </View>

              <View style={styles.productDetails}>
                <Text style={styles.productTarget}>{product.target} • {product.category}</Text>
                <Text numberOfLines={1} style={styles.productTitle}>{product.title}</Text>
                <View style={styles.priceRow}>
                  <Text style={styles.productPrice}>${product.price.toFixed(2)}</Text>
                  <Pressable style={({ pressed }) => [styles.addBtn, { opacity: pressed ? 0.7 : 1 }]}>
                    <Text style={styles.addBtnText}>+</Text>
                  </Pressable>
                </View>
              </View>
            </MotiView>
          ))}
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F0C20' },
  scrollPadding: { paddingBottom: 30 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 60, paddingBottom: 10 },
  brandText: { fontSize: 26, fontWeight: '900', color: '#FFF', letterSpacing: 1.5 },
  brandDot: { color: '#D946EF' },
  headerIcons: { flexDirection: 'row', gap: 12 },
  iconButton: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#1E1B4B', justifyContent: 'center', alignItems: 'center' },
  badge: { position: 'absolute', top: 11, right: 11, width: 7, height: 7, borderRadius: 3.5, backgroundColor: '#6366F1' },
  heroContainer: { height: 380, marginTop: 10 },
  heroSlide: { width: width, height: 380, paddingHorizontal: 20 },
  heroImage: { width: width - 40, height: '100%', borderRadius: 20, resizeMode: 'cover' },
  gradientOverlay: { position: 'absolute', left: 20, right: 20, top: 0, bottom: 0, borderRadius: 20, backgroundColor: 'rgba(15, 12, 32, 0.4)' },
  heroContent: { position: 'absolute', bottom: 30, left: 40, right: 40 },
  tagRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginBottom: 6 },
  heroTag: { color: '#D946EF', fontSize: 11, fontWeight: '800', letterSpacing: 1.5 },
  heroTitle: { fontSize: 30, fontWeight: '900', color: '#FFF', lineHeight: 36, marginBottom: 8 },
  heroSubtitle: { color: '#CBD5E1', fontSize: 13, marginBottom: 15 },
  heroButton: { backgroundColor: '#FFF', paddingVertical: 12, paddingHorizontal: 20, borderRadius: 12, alignSelf: 'flex-start' },
  heroButtonText: { color: '#0F0C20', fontWeight: '700', fontSize: 13 },
  filterSection: { marginTop: 20, paddingHorizontal: 20 },
  filterHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 18, fontWeight: '800', color: '#FFF' },
  filterGap: { marginRight: 8 },
  filterBubble: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 16, borderWidth: 1, borderColor: 'rgba(99, 102, 241, 0.15)' },
  filterText: { color: '#94A3B8', fontWeight: '600', fontSize: 13 },
  activeFilterText: { color: '#FFF', fontWeight: '700' },
  gridContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', paddingHorizontal: 20, marginTop: 20, gap: 14 },
  productCard: { width: CARD_WIDTH, backgroundColor: '#1E1B4B', borderRadius: 16, overflow: 'hidden', borderWidth: 1, borderColor: 'rgba(217, 70, 239, 0.03)' },
  imageWrapper: { width: '100%', height: 160, position: 'relative' },
  productImage: { width: '100%', height: '100%', resizeMode: 'cover' },
  productTagBadge: { position: 'absolute', top: 8, left: 8, backgroundColor: 'rgba(15, 12, 32, 0.7)', paddingHorizontal: 6, paddingVertical: 3, borderRadius: 6 },
  productTagText: { color: '#A855F7', fontSize: 9, fontWeight: '700' },
  favoriteButton: { position: 'absolute', top: 8, right: 8, width: 28, height: 28, borderRadius: 14, backgroundColor: 'rgba(15, 12, 32, 0.5)', justifyContent: 'center', alignItems: 'center' },
  productDetails: { padding: 10 },
  productTarget: { color: '#6366F1', fontSize: 10, fontWeight: '700', textTransform: 'uppercase', marginBottom: 2 },
  productTitle: { color: '#FFF', fontSize: 14, fontWeight: '600', marginBottom: 6 },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  productPrice: { color: '#FFF', fontSize: 15, fontWeight: '800' },
  addBtn: { width: 26, height: 26, borderRadius: 13, backgroundColor: '#D946EF', justifyContent: 'center', alignItems: 'center' },
  addBtnText: { color: '#FFF', fontSize: 14, fontWeight: '600', lineHeight: 16 }
});