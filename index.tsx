import { NEWS_API_KEY, NEWS_API_URL } from '@/constants/newsConfig';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Image, Linking, RefreshControl, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface NewsItem {
  title: string;
  description: string;
  url: string;
  urlToImage?: string;
  publishedAt: string;
  source: {
    name: string;
  };
}

const DEMO_NEWS: NewsItem[] = [
  {
    title: 'React Native 0.74 Released with Major Performance Improvements',
    description: 'The latest version brings 30% faster app launches and improved memory management across all platforms.',
    url: 'https://reactnative.dev/blog',
    urlToImage: 'https://via.placeholder.com/400x200?text=React+Native+0.74',
    publishedAt: '2024-01-23T10:00:00Z',
    source: { name: 'React Native Blog' },
  },
  {
    title: 'TypeScript 5.4 Enhances Type Safety',
    description: 'New features include better type inference and improved error messages for developers.',
    url: 'https://www.typescriptlang.org',
    urlToImage: 'https://via.placeholder.com/400x200?text=TypeScript+5.4',
    publishedAt: '2024-01-22T14:30:00Z',
    source: { name: 'TypeScript Blog' },
  },
  {
    title: 'JavaScript Framework Benchmark 2024',
    description: 'Latest performance benchmarks show interesting results across popular frameworks.',
    url: 'https://krausest.github.io/js-framework-benchmark/',
    urlToImage: 'https://via.placeholder.com/400x200?text=JS+Frameworks',
    publishedAt: '2024-01-21T09:15:00Z',
    source: { name: 'Framework Benchmarks' },
  },
];

const NewsAggregator = () => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchNews = async () => {
    try {
      setError(null);
      // Using demo data if API key is not configured
      if (!NEWS_API_KEY || NEWS_API_KEY === 'YOUR_API_KEY') {
        setNews(DEMO_NEWS);
        return;
      }

      const response = await fetch(`${NEWS_API_URL}&apiKey=${NEWS_API_KEY}`);
      const data = await response.json();
      
      if (data.status === 'ok') {
        setNews(data.articles || []);
      } else {
        setError(data.message || 'Failed to fetch news');
        setNews(DEMO_NEWS);
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Network error occurred';
      setError(`Error: ${errorMessage}`);
      setNews(DEMO_NEWS); // Show demo data on error
      console.error('Error fetching news:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchNews();
  };

  const renderNewsItem = ({ item }: { item: NewsItem }) => (
    <TouchableOpacity 
      style={styles.newsItem} 
      onPress={() => Linking.openURL(item.url)}
      activeOpacity={0.7}
    >
      {item.urlToImage && (
        <Image
          source={{ uri: item.urlToImage }}
          style={styles.newsImage}
          resizeMode="cover"
        />
      )}
      <View style={styles.newsContent}>
        <Text style={styles.newsTitle} numberOfLines={3}>{item.title}</Text>
        <Text style={styles.newsDescription} numberOfLines={2}>{item.description}</Text>
        <View style={styles.newsFooter}>
          <Text style={styles.newsSource}>{item.source.name}</Text>
          <Text style={styles.newsDate}>{new Date(item.publishedAt).toLocaleDateString()}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyStateContainer}>
      <Text style={styles.emptyStateTitle}>No News Available</Text>
      <Text style={styles.emptyStateText}>Currently showing demo articles.</Text>
      <Text style={styles.emptyStateText}>To use real news data:</Text>
      <Text style={styles.instructionText}>1. Get an API key from newsapi.org</Text>
      <Text style={styles.instructionText}>2. Create .env with EXPO_PUBLIC_NEWS_API_KEY=your_key</Text>
      <Text style={styles.instructionText}>3. Restart the app, then pull to refresh</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📰 News Aggregator</Text>
      {error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
          <Text style={styles.errorSubtext}>Showing demo articles instead</Text>
        </View>
      )}
      {loading ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#1a4d2e" />
          <Text style={styles.loadingText}>Fetching news...</Text>
        </View>
      ) : news.length === 0 ? (
        renderEmptyState()
      ) : (
        <FlatList
          data={news}
          keyExtractor={(item, index) => `${item.source.name}-${index}`}
          renderItem={renderNewsItem}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor="#1a4d2e"
            />
          }
          scrollEventThrottle={16}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    paddingTop: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
    paddingHorizontal: 16,
    textAlign: 'center',
    color: '#1a4d2e',
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  loadingText: {
    fontSize: 14,
    color: '#666',
    marginTop: 8,
  },
  errorContainer: {
    backgroundColor: '#ffebee',
    borderLeftWidth: 4,
    borderLeftColor: '#d32f2f',
    padding: 12,
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 4,
  },
  errorText: {
    fontSize: 14,
    color: '#c62828',
    fontWeight: '600',
  },
  errorSubtext: {
    fontSize: 12,
    color: '#d32f2f',
    marginTop: 4,
  },
  newsItem: {
    backgroundColor: '#fff',
    marginHorizontal: 12,
    marginBottom: 12,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  newsImage: {
    width: '100%',
    height: 100,
    backgroundColor: '#e0e0e0',
  },
  newsContent: {
    padding: 12,
  },
  newsTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
    color: '#1a1a1a',
    lineHeight: 22,
  },
  newsDescription: {
    fontSize: 13,
    color: '#555',
    marginBottom: 10,
    lineHeight: 18,
  },
  newsFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    paddingTop: 8,
  },
  newsSource: {
    fontSize: 12,
    color: '#1a4d2e',
    fontWeight: '600',
  },
  newsDate: {
    fontSize: 11,
    color: '#999',
  },
  emptyStateContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyStateTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 12,
  },
  emptyStateText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 4,
  },
  instructionText: {
    fontSize: 12,
    color: '#999',
    textAlign: 'left',
    marginTop: 2,
    marginLeft: 16,
  },
});

export default NewsAggregator;
