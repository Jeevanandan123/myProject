// screens/PostListScreen.js
import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    FlatList,
    ActivityIndicator,
    TouchableOpacity,
    StyleSheet,
    RefreshControl,
} from 'react-native';
import axios from "axios";
export default function PostListScreen({ navigation }) {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);





    useEffect(() => {
        console.log("Component mounted, fetching posts...");
        // fetchPosts();
    }, []);

    // async function fetchPosts() {
    //     console.log("Fetching posts...");
    //     // try {
    //     //     setLoading(true);
    //     //     const res = await axios.get("https://jsonplaceholder.typicode.com/posts");
    //     //     setPosts(res.data);
    //     //     setLoading(false);
    //     //     console.log("Posts fetched:", res.data); 
    //     // } catch (err) {
    //     //     console.error("Error fetching posts", err);
    //     //     setLoading(false);
    //     // }
    // }
    async function onRefresh() {
        setRefreshing(true);
        await fetchPosts();
        setRefreshing(false);
    }

    function renderItem({ item }) {
        return (
            <TouchableOpacity
                style={styles.item}
                onPress={() => navigation.navigate('Details', { post: item })}
            >
                <Text style={styles.itemTitle}>{item.title}</Text>
                <Text style={styles.itemBody} numberOfLines={2}>
                    {item.body}
                </Text>
            </TouchableOpacity>
        );
    }

    return (
        <View style={styles.container}>
         

            <View style={styles.listContainer}>
                {loading ? (
                    <ActivityIndicator size="large" style={{ marginTop: 20 }} />
                ) : (
                    <FlatList
                        data={posts}
                        keyExtractor={(item) => String(item.id)}
                        renderItem={({ item }) => (
                            <TouchableOpacity
                                style={styles.item}
                                onPress={() => navigation.navigate('Details', { post: item })}
                            >
                                <Text style={styles.itemTitle}>{item.title}</Text>
                                <Text style={styles.itemBody} numberOfLines={2}>
                                    {"item.body"}
                                </Text>
                            </TouchableOpacity>
                        )}
                        refreshControl={
                            <RefreshControl
                                refreshing={refreshing}
                                onRefresh={onRefresh}
                            />
                        }
                          ListHeaderComponent={() => (
                            <View style={styles.header}>
                                <Text style={styles.headerText}>Posts List</Text>
                            </View>
                        )}
                        ListFooterComponent={
                            posts.length > 0 ? ( // show footer only when data is available
                                <View style={styles.footer}>
                                    <Text style={styles.footerText}>End of List</Text>
                                </View>
                            ) : null
                        }
                        contentContainerStyle={posts.length === 0 ? { flex: 1 } : undefined}
                        ListEmptyComponent={<Text style={{ textAlign: 'center' }}>No posts</Text>}
                    />
                )}
            </View>

           
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff'
    },
    header: {
        paddingTop: 16,
        paddingBottom: 12,
        alignItems: 'center',
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: '#ddd',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '600'
    },
    listContainer: {
        flex: 1,
        padding: 12
    },
    item: {
        backgroundColor: '#fafafa',
        padding: 12,
        borderRadius: 8,
        marginBottom: 10,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: '#e0e0e0',
    },
    itemTitle: {
        fontSize: 16,
        fontWeight: '700',
        marginBottom: 6
    },
    itemBody: {
        fontSize: 14,
        color: '#444'
    },
    footer: {
        padding: 10,
        alignItems: 'center',
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: '#ddd',
    },
    footerText: {
        color: '#666'
    },
     headerText: {
    fontSize: 18,
    fontWeight: "bold",
  },
});
