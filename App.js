import React, { useState } from 'react';

import {

  View,

  Text,

  TextInput,

  TouchableOpacity,

  StyleSheet,

  SafeAreaView,

  ScrollView,

  Alert,

} from 'react-native';

export default function App() {

  const [screen, setScreen] = useState('home');

  const [message, setMessage] = useState('');

  const [guess, setGuess] = useState('');

  const [messages, setMessages] = useState([

    { id: 1, text: 'You are actually really funny 😂', revealed: false },

    { id: 2, text: 'I think someone has a crush on you 👀', revealed: false },

  ]);

  const [reveals, setReveals] = useState(1);

  const sendMessage = () => {

    if (!message.trim()) {

      Alert.alert('Write something first!');

      return;

    }

    Alert.alert('Message ready!', 'Sharing and receiving messages will be connected in a later step.');

    setMessage('');

  };

  const makeGuess = (id) => {

    if (!guess.trim()) {

      Alert.alert('Enter a name first!');

      return;

    }

    Alert.alert('Guess submitted', 'Your guess has been recorded in this demo.');

    setGuess('');

  };

  const revealSender = (id) => {

    if (reveals <= 0) {

      Alert.alert('No free reveals left', 'You have used your free reveal for today.');

      return;

    }

    setReveals(reveals - 1);

    setMessages(messages.map(item =>

      item.id === id ? { ...item, revealed: true } : item

    ));

  };

  return (

    <SafeAreaView style={styles.container}>

      <View style={styles.header}>

        <Text style={styles.logo}>GUESS WHO?</Text>

        <Text style={styles.subtitle}>Your friends. Their secrets. Your guesses.</Text>

      </View>

      <View style={styles.tabs}>

        <TouchableOpacity onPress={() => setScreen('home')} style={styles.tab}>

          <Text style={styles.tabText}>Home</Text>

        </TouchableOpacity>

        <TouchableOpacity onPress={() => setScreen('inbox')} style={styles.tab}>

          <Text style={styles.tabText}>Inbox</Text>

        </TouchableOpacity>

      </View>

      <ScrollView contentContainerStyle={styles.content}>

        {screen === 'home' ? (

          <>

            <Text style={styles.heading}>Welcome to Guess Who</Text>

            <Text style={styles.description}>

              Share your link on Snapchat and see if you can guess who sent each message.

            </Text>

            <View style={styles.card}>

              <Text style={styles.cardTitle}>Your personal link</Text>

              <Text style={styles.link}>guesswho.app/yourname</Text>

              <TouchableOpacity

                style={styles.button}

                onPress={() => Alert.alert('Coming soon', 'Your personal link will work once accounts are connected.')}

              >

                <Text style={styles.buttonText}>Share my link</Text>

              </TouchableOpacity>

            </View>

            <View style={styles.card}>

              <Text style={styles.cardTitle}>Send an anonymous message</Text>

              <TextInput

                style={styles.input}

                placeholder="Write an anonymous message..."

                placeholderTextColor="#888"

                value={message}

                onChangeText={setMessage}

                multiline

              />

              <TouchableOpacity style={styles.button} onPress={sendMessage}>

                <Text style={styles.buttonText}>Send message</Text>

              </TouchableOpacity>

            </View>

            <TouchableOpacity style={styles.button} onPress={() => setScreen('inbox')}>

              <Text style={styles.buttonText}>View my messages</Text>

            </TouchableOpacity>

          </>

        ) : (

          <>

            <Text style={styles.heading}>Your inbox</Text>

            <Text style={styles.description}>

              You have {messages.length} messages to guess.

            </Text>

            <Text style={styles.reveals}>Free reveals left today: {reveals}</Text>

            {messages.map(item => (

              <View style={styles.card} key={item.id}>

                <Text style={styles.message}>{item.text}</Text>

                {item.revealed ? (

                  <Text style={styles.revealed}>Sender revealed in this demo</Text>

                ) : (

                  <>

                    <TextInput

                      style={styles.input}

                      placeholder="Who do you think sent this?"

                      placeholderTextColor="#888"

                      value={guess}

                      onChangeText={setGuess}

                    />

                    <TouchableOpacity

                      style={styles.button}

                      onPress={() => makeGuess(item.id)}

                    >

                      <Text style={styles.buttonText}>Submit guess</Text>

                    </TouchableOpacity>

                    <TouchableOpacity

                      style={styles.secondaryButton}

                      onPress={() => revealSender(item.id)}

                    >

                      <Text style={styles.secondaryText}>Reveal sender ({reveals} left)</Text>

                    </TouchableOpacity>

                  </>

                )}

              </View>

            ))}

          </>

        )}

      </ScrollView>

      <Text style={styles.footer}>GUESS WHO? • FIND OUT WHO REALLY KNOWS YOU</Text>

    </SafeAreaView>

  );

}

const styles = StyleSheet.create({

  container: { flex: 1, backgroundColor: '#101014' },

  header: { padding: 25, alignItems: 'center' },

  logo: { color: '#a7ff4f', fontSize: 30, fontWeight: '900', letterSpacing: 2 },

  subtitle: { color: '#aaa', marginTop: 7, fontSize: 12 },

  tabs: { flexDirection: 'row', justifyContent: 'center', borderBottomWidth: 1, borderColor: '#29292f' },

  tab: { padding: 15, paddingHorizontal: 35 },

  tabText: { color: 'white', fontWeight: 'bold' },

  content: { padding: 20, paddingBottom: 35 },

  heading: { color: 'white', fontSize: 26, fontWeight: 'bold', marginBottom: 10 },

  description: { color: '#aaa', fontSize: 15, lineHeight: 22, marginBottom: 20 },

  card: { backgroundColor: '#1d1d24', padding: 18, borderRadius: 16, marginBottom: 18 },

  cardTitle: { color: 'white', fontSize: 18, fontWeight: 'bold', marginBottom: 12 },

  link: { color: '#a7ff4f', marginBottom: 15 },

  input: { backgroundColor: '#292932', color: 'white', padding: 14, borderRadius: 10, marginBottom: 12, minHeight: 48 },

  button: { backgroundColor: '#a7ff4f', padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 5 },

  buttonText: { color: '#101014', fontWeight: 'bold', fontSize: 15 },

  secondaryButton: { borderWidth: 1, borderColor: '#a7ff4f', padding: 13, borderRadius: 10, alignItems: 'center', marginTop: 10 },

  secondaryText: { color: '#a7ff4f', fontWeight: 'bold' },

  message: { color: 'white', fontSize: 17, marginBottom: 15 },

  reveals: { color: '#a7ff4f', fontWeight: 'bold', marginBottom: 18 },

  revealed: { color: '#a7ff4f', fontWeight: 'bold' },

  footer: { color: '#666', textAlign: 'center'
