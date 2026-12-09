import React, { useEffect, useRef, useState } from "react";
import {
  Animated, SafeAreaView, StatusBar, StyleSheet, Text, TextInput,
  Pressable, ScrollView, View, KeyboardAvoidingView, Platform
} from "react-native";

const C = { bg: "#090B1B", panel: "#171B32", violet: "#792BFA", cyan: "#00D9FF", white: "#F7F7FF", muted: "#9296B4", line: "#292E4B", red: "#FF526B" };
const initialContacts = [
  { id: "1", name: "Alex", preview: "Hey, what's up?", time: "9:41", color: "#5D7CFF" },
  { id: "2", name: "Jordan", preview: "See you later!", time: "9:18", color: "#A45BFF" },
  { id: "3", name: "Taylor", preview: "Sent a photo", time: "Yesterday", color: "#16B8C8" },
  { id: "4", name: "Morgan", preview: "That sounds good", time: "Yesterday", color: "#E18B59" },
  { id: "5", name: "Riley", preview: "Okay!", time: "Monday", color: "#D45D91" }
];

function BubbleMark({ small = false }) {
  return <View style={[styles.mark, small && { width: 40, height: 40, borderRadius: 14 }]}>
    <View style={styles.markTail} />
    <Text style={[styles.markText, small && { fontSize: 10 }]}>SPΛCEI</Text>
  </View>;
}
function Avatar({ name, color, size = 52 }) {
  return <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: color, alignItems: "center", justifyContent: "center" }}>
    <Text style={{ color: C.white, fontWeight: "800", fontSize: size * .34 }}>{name.slice(0, 1).toUpperCase()}</Text>
  </View>;
}
function Startup({ onDone }) {
  const [showLogo, setShowLogo] = useState(false);
  const fade = useRef(new Animated.Value(0)).current;
  const bubbles = useRef(Array.from({ length: 10 }, () => new Animated.Value(0))).current;
  const stars = useRef(Array.from({ length: 28 }, () => new Animated.Value(0))).current;
  useEffect(() => {
    const sequence = bubbles.map((v, i) => Animated.sequence([
      Animated.delay(i * 105),
      Animated.timing(v, { toValue: 1, duration: 260, useNativeDriver: true }),
      Animated.timing(v, { toValue: 0, duration: 250, useNativeDriver: true })
    ]));
    Animated.stagger(40, sequence).start(() => {
      setShowLogo(true);
      Animated.parallel(stars.map((v, i) => Animated.sequence([
        Animated.delay(i * 24),
        Animated.timing(v, { toValue: 1, duration: 5000, useNativeDriver: true })
      ]))).start(() => {
        Animated.timing(fade, { toValue: 1, duration: 450, useNativeDriver: true }).start();
        setTimeout(onDone, 700);
      });
    });
  }, []);
  return <View style={styles.startup}>
    <StatusBar hidden />
    {bubbles.map((v, i) => <Animated.View key={i} style={[styles.startBubble, {
      opacity: v, transform: [{ scale: v.interpolate({ inputRange: [0, 1], outputRange: [.2, 1] }) }]
    }]}>
      <Text style={styles.dots}>●●●</Text>
    </Animated.View>)}
    {showLogo && <View style={styles.starField}>
      {stars.map((v, i) => <Animated.View key={i} style={[styles.star, {
        left: (i * 37) % 300, top: (i * 61) % 300,
        opacity: v.interpolate({ inputRange: [0, .5, 1], outputRange: [0, 1, 0] }),
        transform: [{ translateX: v.interpolate({ inputRange: [0, 1], outputRange: [((i * 17) % 180) - 90, 0] }) }, { translateY: v.interpolate({ inputRange: [0, 1], outputRange: [((i * 23) % 180) - 90, 0] }) }]
      }]} />)}
      <Animated.View style={{ opacity: fade, alignItems: "center" }}>
        <BubbleMark />
        <Text style={styles.brand}>SPΛCEI</Text>
      </Animated.View>
    </View>}
  </View>;
}
function TopBar({ title, onBack }) {
  return <View style={styles.topbar}>
    {onBack ? <Pressable onPress={onBack} style={styles.back}><Text style={styles.backText}>‹</Text></Pressable> : <BubbleMark small />}
    <Text style={styles.topTitle}>{title}</Text>
    <View style={{ width: 40 }} />
  </View>;
}
export default function App() {
  const [started, setStarted] = useState(false);
  const [screen, setScreen] = useState("home");
  const [contacts] = useState(initialContacts);
  const [active, setActive] = useState(initialContacts[0]);
  const [messages, setMessages] = useState({ "1": [{ id: "m1", text: "Hey, what's up?", mine: false }] });
  const [draft, setDraft] = useState("");
  const [search, setSearch] = useState("");
  const [aiOn, setAiOn] = useState(false);
  const [finderText, setFinderText] = useState("");
  const [expanded, setExpanded] = useState("");
  const list = messages[active.id] || [];
  const send = () => {
    const text = draft.trim();
    if (!text) return;
    setMessages(prev => ({ ...prev, [active.id]: [...(prev[active.id] || []), { id: String(Date.now()), text, mine: true }] }));
    setDraft("");
  };
  if (!started) return <Startup onDone={() => setStarted(true)} />;
  const openChat = c => { setActive(c); setScreen("chat"); };
  return <SafeAreaView style={styles.safe}>
    <StatusBar barStyle="light-content" backgroundColor={C.bg} />
    {screen === "home" && <>
      <View style={styles.homeHeader}><View><Text style={styles.eyebrow}>YOUR UNIVERSE</Text><Text style={styles.heading}>Messages</Text></View><BubbleMark small /></View>
      <View style={styles.search}><Text style={styles.searchIcon}>⌕</Text><TextInput value={search} onChangeText={setSearch} placeholder="Search contacts" placeholderTextColor={C.muted} style={styles.searchInput} /></View>
      <ScrollView contentContainerStyle={styles.contactList}>
        <Text style={styles.section}>CONTACTS</Text>
        {contacts.filter(c => c.name.toLowerCase().includes(search.toLowerCase())).map(c =>
          <Pressable key={c.id} onPress={() => openChat(c)} style={styles.contactRow}>
            <Avatar name={c.name} color={c.color} />
            <View style={styles.contactInfo}><Text style={styles.contactName}>{c.name}</Text><Text style={styles.preview}>{(messages[c.id] || []).slice(-1)[0]?.text || c.preview}</Text></View>
            <Text style={styles.time}>{c.time}</Text>
          </Pressable>
        )}
        <Pressable onPress={() => setScreen("finder")} style={styles.finderCard}><Text style={styles.finderTitle}>Connect a messaging app</Text><Text style={styles.finderSub}>Check which services SPΛCEI can work with.</Text><Text style={styles.finderArrow}>›</Text></Pressable>
      </ScrollView>
    </>}
    {screen === "chat" && <>
      <TopBar title={active.name} onBack={() => setScreen("home")} />
      <View style={styles.chatHeader}><Avatar name={active.name} color={active.color} size={38} /><View><Text style={styles.contactName}>{active.name}</Text><Text style={styles.online}>Demo conversation</Text></View></View>
      <ScrollView style={styles.chatScroll} contentContainerStyle={styles.chatBody}>
        {list.map(m => <View key={m.id} style={[styles.message, m.mine ? styles.mine : styles.theirs]}><Text style={styles.messageText}>{m.text}</Text></View>)}
      </ScrollView>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <View style={styles.composer}><TextInput value={draft} onChangeText={setDraft} placeholder="Write a message" placeholderTextColor={C.muted} style={styles.composerInput} multiline /><Pressable onPress={send} style={styles.send}><Text style={styles.sendText}>Send</Text></Pressable></View>
      </KeyboardAvoidingView>
    </>}
    {screen === "finder" && <>
      <TopBar title="App Finder" onBack={() => setScreen("home")} />
      <ScrollView contentContainerStyle={styles.page}>
        <Text style={styles.heading}>Find your app</Text><Text style={styles.muted}>Choose a service or search for another one.</Text>
        <TextInput value={finderText} onChangeText={setFinderText} placeholder="Search messaging apps" placeholderTextColor={C.muted} style={styles.search} />
        {["SMS / Text Messages", "WhatsApp", "Instagram", "Discord", "Telegram", "Snapchat", "Signal", "Messenger", "Other"].filter(x => x.toLowerCase().includes(finderText.toLowerCase())).map(name =>
          <View key={name} style={styles.appRow}><View style={{ flex: 1 }}><Text style={styles.appName}>{name}</Text><Text style={styles.unsupported}>Not supported</Text></View><Pressable onPress={() => setExpanded(expanded === name ? "" : name)}><Text style={styles.learn}>{expanded === name ? "Close" : "Why?"}</Text></Pressable>
          {expanded === name && <Text style={styles.explain}>This connection is not enabled in this version. Messaging apps limit how other apps can access private conversations. SPΛCEI will only support services through approved, permission-based integrations.</Text>}</View>
        )}
      </ScrollView>
    </>}
    {screen === "settings" && <>
      <TopBar title="Settings" />
      <View style={styles.page}>
        <Text style={styles.heading}>SPΛCEI Assistant</Text><Text style={styles.muted}>The assistant is off by default. This demo does not send messages automatically.</Text>
        <Pressable onPress={() => setAiOn(!aiOn)} style={styles.settingRow}><Text style={styles.appName}>Assistant</Text><Text style={[styles.toggle, aiOn && styles.toggleOn]}>{aiOn ? "ON" : "OFF"}</Text></Pressable>
        <Text style={styles.smallNote}>This prototype stores demo messages only in app memory. No account, cloud sync, or real messaging connection is active.</Text>
      </View>
    </>}
    <View style={styles.nav}>
      {[["home","Messages"],["finder","App Finder"],["settings","Settings"]].map(([id,label]) => <Pressable key={id} onPress={() => setScreen(id)} style={styles.navItem}><View style={[styles.navDot, screen === id && styles.navDotActive]} /><Text style={[styles.navLabel, screen === id && styles.navLabelActive]}>{label}</Text></Pressable>)}
    </View>
  </SafeAreaView>;
}
const styles = StyleSheet.create({
  safe:{flex:1,backgroundColor:C.bg}, startup:{flex:1,backgroundColor:C.bg,alignItems:"center",justifyContent:"center",overflow:"hidden"},
  startBubble:{position:"absolute",width:72,height:42,borderRadius:18,borderWidth:1,borderColor:C.violet,alignItems:"center",justifyContent:"center",backgroundColor:C.panel},
  dots:{color:C.cyan,fontSize:13,letterSpacing:3},starField:{width:300,height:300,alignItems:"center",justifyContent:"center"},
  star:{position:"absolute",width:3,height:3,borderRadius:2,backgroundColor:C.white},mark:{width:176,height:62,borderRadius:28,borderWidth:2,borderColor:C.violet,alignItems:"center",justifyContent:"center",backgroundColor:C.panel},
  markTail:{position:"absolute",bottom:2,left:23,width:0,height:0,borderTopWidth:11,borderTopColor:C.violet,borderRightWidth:10,borderRightColor:"transparent",transform:[{rotate:"10deg"}]},
  markText:{color:C.white,fontSize:22,fontWeight:"900",letterSpacing:1.5},brand:{color:C.white,fontSize:28,fontWeight:"900",letterSpacing:5,marginTop:14},
  homeHeader:{paddingHorizontal:22,paddingTop:20,paddingBottom:18,flexDirection:"row",alignItems:"center",justifyContent:"space-between"},
  eyebrow:{color:C.cyan,fontSize:10,letterSpacing:2,fontWeight:"800"},heading:{color:C.white,fontSize:29,fontWeight:"800",marginTop:4},
  topbar:{height:62,paddingHorizontal:18,flexDirection:"row",alignItems:"center",justifyContent:"space-between",borderBottomWidth:1,borderBottomColor:C.line},
  topTitle:{color:C.white,fontSize:18,fontWeight:"800"},back:{width:40},backText:{color:C.white,fontSize:34},search:{marginHorizontal:20,marginVertical:10,backgroundColor:C.panel,borderRadius:15,paddingHorizontal:14,minHeight:48,flexDirection:"row",alignItems:"center"},
  searchIcon:{color:C.cyan,fontSize:25,marginRight:10},searchInput:{color:C.white,flex:1,fontSize:15},contactList:{paddingHorizontal:20,paddingBottom:30},
  section:{color:C.muted,fontSize:11,fontWeight:"800",letterSpacing:2,marginTop:18,marginBottom:12},contactRow:{flexDirection:"row",alignItems:"center",paddingVertical:12,borderBottomWidth:1,borderBottomColor:C.line},
  contactInfo:{flex:1,marginLeft:13},contactName:{color:C.white,fontWeight:"800",fontSize:16},preview:{color:C.muted,fontSize:13,marginTop:4},time:{color:C.muted,fontSize:11},
  finderCard:{marginTop:25,backgroundColor:C.panel,borderRadius:18,padding:18,borderWidth:1,borderColor:C.line},finderTitle:{color:C.white,fontWeight:"800",fontSize:16},finderSub:{color:C.muted,marginTop:7,fontSize:13},finderArrow:{color:C.cyan,fontSize:25,position:"absolute",right:18,top:18},
  chatHeader:{flexDirection:"row",alignItems:"center",gap:11,padding:14,borderBottomWidth:1,borderBottomColor:C.line},online:{color:C.cyan,fontSize:11,marginTop:3},chatScroll:{flex:1},chatBody:{padding:16,gap:10,justifyContent:"flex-end"},
  message:{maxWidth:"82%",padding:12,borderRadius:16},mine:{alignSelf:"flex-end",backgroundColor:C.violet,borderBottomRightRadius:4},theirs:{alignSelf:"flex-start",backgroundColor:C.panel,borderBottomLeftRadius:4},messageText:{color:C.white,fontSize:15},
  composer:{flexDirection:"row",alignItems:"center",padding:12,borderTopWidth:1,borderTopColor:C.line,gap:9},composerInput:{flex:1,backgroundColor:C.panel,color:C.white,borderRadius:18,paddingHorizontal:15,paddingVertical:10,maxHeight:100},send:{backgroundColor:C.violet,paddingHorizontal:17,paddingVertical:12,borderRadius:16},sendText:{color:C.white,fontWeight:"800"},
  page:{padding:20,paddingBottom:40},muted:{color:C.muted,fontSize:14,lineHeight:21,marginTop:8,marginBottom:14},appRow:{backgroundColor:C.panel,padding:15,borderRadius:14,marginBottom:9,flexDirection:"row",alignItems:"center",flexWrap:"wrap"},appName:{color:C.white,fontWeight:"700",fontSize:15},unsupported:{color:C.red,fontSize:10,fontWeight:"800",borderWidth:1,borderColor:C.red,borderRadius:12,overflow:"hidden",paddingHorizontal:8,paddingVertical:3,alignSelf:"flex-start",marginTop:6},learn:{color:C.cyan,fontWeight:"700",padding:8},explain:{color:C.muted,fontSize:12,lineHeight:18,width:"100%",marginTop:12},
  settingRow:{backgroundColor:C.panel,borderRadius:14,padding:16,flexDirection:"row",justifyContent:"space-between",alignItems:"center",marginTop:14},toggle:{color:C.muted,fontWeight:"900"},toggleOn:{color:C.cyan},smallNote:{color:C.muted,fontSize:12,lineHeight:18,marginTop:18},
  nav:{height:70,borderTopWidth:1,borderTopColor:C.line,flexDirection:"row",justifyContent:"space-around",alignItems:"center"},navItem:{alignItems:"center",justifyContent:"center",gap:5,flex:1},navDot:{width:6,height:6,borderRadius:4,backgroundColor:C.muted},navDotActive:{backgroundColor:C.cyan,width:18},navLabel:{color:C.muted,fontSize:10,fontWeight:"700"},navLabelActive:{color:C.white}
});