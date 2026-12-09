import "react-native-url-polyfill/auto";
import React, { useEffect, useRef, useState } from "react";
import { Alert, Animated, KeyboardAvoidingView, Platform, Pressable, SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TextInput, View } from "react-native";
import * as SecureStore from "expo-secure-store";
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;
const C = { bg:"#090B1B", panel:"#171B32", violet:"#792BFA", cyan:"#00D9FF", white:"#F7F7FF", muted:"#9296B4", line:"#292E4B", red:"#FF526B" };
const secureStorage = {
  getItem: key => SecureStore.getItemAsync(key),
  setItem: (key, value) => SecureStore.setItemAsync(key, value),
  removeItem: key => SecureStore.deleteItemAsync(key)
};
const supabase = SUPABASE_URL && SUPABASE_ANON_KEY ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: { storage: secureStorage, autoRefreshToken:true, persistSession:true, detectSessionInUrl:false }
}) : null;

function Button({ title, onPress, secondary=false, disabled=false }) {
  return <Pressable disabled={disabled} onPress={onPress} style={[s.button, secondary && s.secondary, disabled && {opacity:.45}]}><Text style={[s.buttonText, secondary && {color:C.cyan}]}>{title}</Text></Pressable>;
}
function Field(props) { return <TextInput placeholderTextColor={C.muted} style={s.field} autoCapitalize="none" {...props} />; }
function Logo() { return <View style={s.logo}><Text style={s.logoText}>SPΛCEI</Text></View>; }


function Startup({ onDone }) {
  const bubbles = useRef(Array.from({length:10},()=>new Animated.Value(0))).current;
  const stars = useRef(Array.from({length:34},()=>new Animated.Value(0))).current;
  const logo = useRef(new Animated.Value(0)).current;
  useEffect(()=>{
    const bubbleRun=Animated.stagger(55,bubbles.map(v=>Animated.sequence([
      Animated.timing(v,{toValue:1,duration:190,useNativeDriver:true}),
      Animated.timing(v,{toValue:0,duration:170,useNativeDriver:true})
    ])));
    bubbleRun.start(()=>{
      Animated.parallel(stars.map((v,i)=>Animated.sequence([
        Animated.delay(i*12),
        Animated.timing(v,{toValue:1,duration:5000,useNativeDriver:true})
      ]))).start(()=>{
        Animated.timing(logo,{toValue:1,duration:450,useNativeDriver:true}).start(()=>onDone());
      });
    });
  },[]);
  return <View style={s.splash}>
    {bubbles.map((v,i)=><Animated.View key={"b"+i} style={[s.splashBubble,{opacity:v,transform:[{scale:v.interpolate({inputRange:[0,1],outputRange:[.25,1]})},{translateX:((i%5)-2)*48},{translateY:(Math.floor(i/5)-.5)*90}]}]}>
      <Text style={s.splashDots}>●●●</Text>
    </Animated.View>)}
    {stars.map((v,i)=><Animated.View key={"s"+i} style={[s.splashStar,{
      left:((i*43)%280)-140,top:((i*67)%260)-130,
      opacity:v.interpolate({inputRange:[0,.65,1],outputRange:[0,1,0]}),
      transform:[{translateX:v.interpolate({inputRange:[0,1],outputRange:[((i*19)%200)-100,0]})},{translateY:v.interpolate({inputRange:[0,1],outputRange:[((i*29)%200)-100,0]})}]
    }]}/>)}
    <Animated.View style={{opacity:logo,alignItems:"center",transform:[{scale:logo.interpolate({inputRange:[0,1],outputRange:[.75,1]})}]}}>
      <View style={s.splashLogo}><Text style={s.splashLogoText}>SPΛCEI</Text></View>
      <Text style={s.splashBrand}>SPΛCEI</Text>
    </Animated.View>
  </View>;
}

export default function App() {
  const [showStartup,setShowStartup]=useState(true);
  const [session,setSession]=useState(null), [booting,setBooting]=useState(true), [mode,setMode]=useState("signin");
  const [email,setEmail]=useState(""), [password,setPassword]=useState(""), [username,setUsername]=useState("");
  const [profile,setProfile]=useState(null), [screen,setScreen]=useState("home"), [contacts,setContacts]=useState([]);
  const [query,setQuery]=useState(""), [matches,setMatches]=useState([]), [active,setActive]=useState(null), [messages,setMessages]=useState([]);
  const [draft,setDraft]=useState(""), [loading,setLoading]=useState(false), [aiBusy,setAiBusy]=useState(false), [aiOn,setAiOn]=useState(false);
  const [subscription,setSubscription]=useState(null), [error,setError]=useState("");

  useEffect(()=>{
    if(!supabase){setBooting(false);return;}
    supabase.auth.getSession().then(({data})=>{setSession(data.session);setBooting(false);});
    const {data:{subscription:sub}}=supabase.auth.onAuthStateChange((_event,next)=>setSession(next));
    return ()=>sub.unsubscribe();
  },[]);
  useEffect(()=>{ if(session?.user) loadProfileAndChats(); else {setProfile(null);setContacts([]);setActive(null);} },[session?.user?.id]);
  useEffect(()=>{
    if(!session?.user || !active?.id) return;
    loadMessages(active.id);
    const channel=supabase.channel("chat-"+active.id).on("postgres_changes",{event:"INSERT",schema:"public",table:"messages",filter:"conversation_id=eq."+active.id},payload=>{
      setMessages(prev=>prev.some(m=>m.id===payload.new.id)?prev:[...prev,payload.new]);
    }).subscribe();
    setSubscription(channel);
    return ()=>{supabase.removeChannel(channel);setSubscription(null);};
  },[active?.id,session?.user?.id]);

  async function loadProfileAndChats(){
    const uid=session.user.id;
    const p=await supabase.from("profiles").select("id,username,display_name").eq("id",uid).maybeSingle();
    if(p.error){setError(p.error.message);return;} setProfile(p.data);
    const mine=await supabase.from("conversation_members").select("conversation_id").eq("user_id",uid);
    if(mine.error){setError(mine.error.message);return;}
    const ids=(mine.data||[]).map(x=>x.conversation_id);
    if(!ids.length){setContacts([]);return;}
    const [convRes,memRes,msgRes]=await Promise.all([
      supabase.from("conversations").select("id,created_at").in("id",ids).order("created_at",{ascending:false}),
      supabase.from("conversation_members").select("conversation_id,user_id").in("conversation_id",ids).neq("user_id",uid),
      supabase.from("messages").select("conversation_id,body,created_at").in("conversation_id",ids).order("created_at",{ascending:false})
    ]);
    if(convRes.error||memRes.error||msgRes.error){setError(convRes.error?.message||memRes.error?.message||msgRes.error?.message);return;}
    const userIds=[...new Set(memRes.data.map(x=>x.user_id))];
    const users=userIds.length?await supabase.from("profiles").select("id,username,display_name").in("id",userIds):{data:[]};
    const rows=convRes.data.map(c=>{
      const member=memRes.data.find(m=>m.conversation_id===c.id);
      const u=users.data?.find(x=>x.id===member?.user_id);
      const last=msgRes.data.find(m=>m.conversation_id===c.id);
      return {id:c.id,userId:u?.id,name:u?.display_name||u?.username||"Conversation",username:u?.username||"",preview:last?.body||"Start a conversation"};
    });
    setContacts(rows);
  }
  async function loadMessages(id){
    const r=await supabase.from("messages").select("id,conversation_id,sender_id,body,created_at").eq("conversation_id",id).order("created_at",{ascending:true}).limit(150);
    if(r.error){setError(r.error.message);return;} setMessages(r.data||[]);
  }
  async function authenticate(){
    setError("");setLoading(true);
    try{
      if(mode==="signup"){
        const clean=username.trim().toLowerCase();
        if(!/^[a-z0-9_]{3,20}$/.test(clean)) throw new Error("Username must be 3–20 characters: letters, numbers, or underscores.");
        const r=await supabase.auth.signUp({email:email.trim(),password,options:{data:{username:clean,display_name:clean}}});
        if(r.error) throw r.error;
        if(!r.data.session) Alert.alert("Check your email","Confirm your email address, then sign in.");
      } else {
        const r=await supabase.auth.signInWithPassword({email:email.trim(),password});
        if(r.error) throw r.error;
      }
    }catch(e){setError(e.message||"Could not authenticate.");}
    finally{setLoading(false);}
  }
  async function signOut(){await supabase.auth.signOut();setScreen("home");}
  async function searchUsers(){
    const q=query.trim().replace(/^@/,"");
    if(q.length<2){setMatches([]);return;}
    const r=await supabase.from("profiles").select("id,username,display_name").ilike("username",q+"%").neq("id",session.user.id).limit(15);
    if(r.error){setError(r.error.message);return;}setMatches(r.data||[]);
  }
  async function startConversation(user){
    setLoading(true);setError("");
    try{
      const c=await supabase.from("conversations").insert({created_by:session.user.id}).select("id").single();
      if(c.error) throw c.error;
      const m=await supabase.from("conversation_members").insert([{conversation_id:c.data.id,user_id:session.user.id},{conversation_id:c.data.id,user_id:user.id}]);
      if(m.error) throw m.error;
      const next={id:c.data.id,userId:user.id,name:user.display_name||user.username,username:user.username,preview:"Start a conversation"};
      setContacts(prev=>[next,...prev]);setActive(next);setMessages([]);setScreen("chat");setQuery("");setMatches([]);
    }catch(e){setError(e.message||"Could not start conversation.");}
    finally{setLoading(false);}
  }
  async function sendMessage(){
    const body=draft.trim();if(!body||!active)return;
    setDraft("");
    const r=await supabase.from("messages").insert({conversation_id:active.id,sender_id:session.user.id,body}).select("id,conversation_id,sender_id,body,created_at").single();
    if(r.error){setDraft(body);setError(r.error.message);return;}
    setMessages(prev=>prev.some(m=>m.id===r.data.id)?prev:[...prev,r.data]);
    setContacts(prev=>prev.map(c=>c.id===active.id?{...c,preview:body}:c));
  }
  async function getAiSuggestion(){
    if(!active)return;
    setAiBusy(true);setError("");
    try{
      const r=await supabase.functions.invoke("ai-suggest",{body:{conversation_id:active.id}});
      if(r.error) throw r.error;
      if(!r.data?.suggestion) throw new Error("No suggestion was returned.");
      setDraft(r.data.suggestion);
    }catch(e){setError("AI suggestion unavailable: "+(e.message||"Check the backend setup."));}
    finally{setAiBusy(false);}
  }
  if(booting) return <SafeAreaView style={s.center}><Logo/><Text style={s.muted}>Starting SPΛCEI Message…</Text></SafeAreaView>;
  if(showStartup) return <Startup onDone={()=>setShowStartup(false)}/>;
  if(!supabase) return <SafeAreaView style={s.center}><Logo/><Text style={s.title}>Backend setup needed</Text><Text style={s.muted}>Add EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY to your local .env file. See the setup guide in the project folder.</Text></SafeAreaView>;
  if(!session) return <SafeAreaView style={s.safe}><StatusBar barStyle="light-content"/><KeyboardAvoidingView style={s.center} behavior={Platform.OS==="ios"?"padding":undefined}><Logo/><Text style={s.title}>{mode==="signin"?"Welcome back":"Create your account"}</Text><Text style={s.muted}>Your SPΛCEI account keeps your conversations synced.</Text>{mode==="signup"&&<Field value={username} onChangeText={setUsername} placeholder="Username"/>}<Field value={email} onChangeText={setEmail} placeholder="Email address" keyboardType="email-address"/><Field value={password} onChangeText={setPassword} placeholder="Password" secureTextEntry/><Button title={loading?"Please wait":mode==="signin"?"Sign in":"Create account"} onPress={authenticate} disabled={loading||!email||!password}/><Pressable onPress={()=>{setMode(mode==="signin"?"signup":"signin");setError("");}}><Text style={s.link}>{mode==="signin"?"Create a new account":"I already have an account"}</Text></Pressable>{!!error&&<Text style={s.error}>{error}</Text>}</KeyboardAvoidingView></SafeAreaView>;

  return <SafeAreaView style={s.safe}><StatusBar barStyle="light-content" backgroundColor={C.bg}/>
    {screen==="home"&&<><View style={s.header}><View><Text style={s.kicker}>YOUR UNIVERSE</Text><Text style={s.title}>Messages</Text><Text style={s.muted}>Signed in as @{profile?.username||"user"}</Text></View><Logo/></View><View style={s.content}><Text style={s.section}>YOUR CHATS</Text><ScrollView>{contacts.map(c=><Pressable key={c.id} style={s.contact} onPress={()=>{setActive(c);setScreen("chat");}}><View style={s.avatar}><Text style={s.avatarText}>{c.name.slice(0,1).toUpperCase()}</Text></View><View style={{flex:1}}><Text style={s.name}>{c.name}</Text><Text style={s.muted} numberOfLines={1}>{c.preview}</Text></View><Text style={s.arrow}>›</Text></Pressable>)}{!contacts.length&&<Text style={s.muted}>No conversations yet. Find someone by username to start one.</Text>}</ScrollView><Button title="Find people" onPress={()=>setScreen("find")}/><Button title="Account settings" secondary onPress={()=>setScreen("account")}/></View></>}
    {screen==="find"&&<><View style={s.header}><Pressable onPress={()=>setScreen("home")}><Text style={s.link}>‹ Back</Text></Pressable><Text style={s.title}>Find people</Text></View><View style={s.content}><Text style={s.muted}>Search usernames. Only registered SPΛCEI users appear.</Text><Field value={query} onChangeText={setQuery} placeholder="Search username" onSubmitEditing={searchUsers}/><Button title="Search" onPress={searchUsers}/><ScrollView>{matches.map(u=><View key={u.id} style={s.contact}><View style={s.avatar}><Text style={s.avatarText}>{u.username.slice(0,1).toUpperCase()}</Text></View><View style={{flex:1}}><Text style={s.name}>{u.display_name||u.username}</Text><Text style={s.muted}>@{u.username}</Text></View><Pressable onPress={()=>startConversation(u)}><Text style={s.link}>Message</Text></Pressable></View>)}</ScrollView></View></>}
    {screen==="chat"&&active&&<><View style={s.chatTop}><Pressable onPress={()=>{setScreen("home");setActive(null);}}><Text style={s.link}>‹ Chats</Text></Pressable><View><Text style={s.name}>{active.name}</Text><Text style={s.muted}>@{active.username}</Text></View><View style={{width:45}}/></View><ScrollView style={{flex:1}} contentContainerStyle={s.messageList}>{messages.map(m=><View key={m.id} style={[s.bubble,m.sender_id===session.user.id?s.mine:s.theirs]}><Text style={s.messageText}>{m.body}</Text><Text style={s.messageTime}>{new Date(m.created_at).toLocaleTimeString([], {hour:"numeric",minute:"2-digit"})}</Text></View>)}</ScrollView><View style={s.composer}><Field value={draft} onChangeText={setDraft} placeholder="Write a message" multiline/><Pressable style={s.send} onPress={sendMessage}><Text style={s.sendText}>Send</Text></Pressable></View><View style={s.aiRow}><Text style={s.muted}>AI drafts a suggestion for you to review.</Text><Pressable onPress={getAiSuggestion} disabled={aiBusy}><Text style={s.link}>{aiBusy?"Thinking…":"Suggest reply"}</Text></Pressable></View></>}
    {screen==="account"&&<><View style={s.header}><Pressable onPress={()=>setScreen("home")}><Text style={s.link}>‹ Back</Text></Pressable><Text style={s.title}>Account</Text></View><View style={s.content}><Text style={s.name}>{profile?.display_name}</Text><Text style={s.muted}>@{profile?.username}</Text><Text style={s.muted}>Cloud account is active. Your messages are stored securely by the configured backend.</Text><Button title="Sign out" secondary onPress={signOut}/></View></>}
    {!!error&&<Pressable onPress={()=>setError("")} style={s.errorToast}><Text style={s.error}>{error}  ×</Text></Pressable>}
  </SafeAreaView>;
}

const s=StyleSheet.create({
 splash:{flex:1,backgroundColor:C.bg,alignItems:"center",justifyContent:"center",overflow:"hidden"},splashBubble:{position:"absolute",width:68,height:40,borderRadius:18,borderWidth:1,borderColor:C.violet,backgroundColor:C.panel,alignItems:"center",justifyContent:"center"},splashDots:{color:C.cyan,fontSize:12,letterSpacing:2},splashStar:{position:"absolute",width:3,height:3,borderRadius:2,backgroundColor:C.white},splashLogo:{borderWidth:2,borderColor:C.violet,borderRadius:25,paddingHorizontal:30,paddingVertical:15,backgroundColor:C.panel},splashLogoText:{color:C.white,fontSize:22,fontWeight:"900",letterSpacing:2},splashBrand:{color:C.white,fontSize:24,fontWeight:"900",letterSpacing:5,marginTop:14},safe:{flex:1,backgroundColor:C.bg},center:{flex:1,backgroundColor:C.bg,justifyContent:"center",alignItems:"center",padding:26,gap:14},logo:{borderWidth:1.5,borderColor:C.violet,borderRadius:17,paddingHorizontal:13,paddingVertical:9,backgroundColor:C.panel},logoText:{color:C.white,fontWeight:"900",letterSpacing:1.3,fontSize:13},
 title:{color:C.white,fontSize:27,fontWeight:"900",marginVertical:8},muted:{color:C.muted,fontSize:13,lineHeight:19},kicker:{color:C.cyan,fontSize:10,letterSpacing:2,fontWeight:"800"},header:{padding:20,flexDirection:"row",justifyContent:"space-between",alignItems:"center"},content:{flex:1,paddingHorizontal:20,paddingBottom:20},section:{color:C.muted,fontWeight:"800",letterSpacing:1.5,fontSize:11,marginBottom:10},
 field:{backgroundColor:C.panel,color:C.white,borderRadius:13,paddingHorizontal:14,paddingVertical:13,minHeight:48,marginVertical:6,width:"100%",borderWidth:1,borderColor:C.line},button:{backgroundColor:C.violet,padding:15,borderRadius:13,alignItems:"center",marginTop:10},secondary:{backgroundColor:C.panel,borderWidth:1,borderColor:C.line},buttonText:{color:C.white,fontWeight:"800"},link:{color:C.cyan,fontWeight:"800",padding:10},error:{color:C.red,fontSize:12,textAlign:"center"},contact:{flexDirection:"row",alignItems:"center",gap:12,paddingVertical:13,borderBottomWidth:1,borderBottomColor:C.line},avatar:{width:43,height:43,borderRadius:22,backgroundColor:C.violet,alignItems:"center",justifyContent:"center"},avatarText:{color:C.white,fontWeight:"900",fontSize:17},name:{color:C.white,fontSize:16,fontWeight:"800"},arrow:{color:C.cyan,fontSize:25},chatTop:{height:62,paddingHorizontal:15,flexDirection:"row",alignItems:"center",justifyContent:"space-between",borderBottomWidth:1,borderBottomColor:C.line},messageList:{padding:15,gap:9,justifyContent:"flex-end"},bubble:{maxWidth:"82%",padding:12,borderRadius:15},mine:{alignSelf:"flex-end",backgroundColor:C.violet,borderBottomRightRadius:4},theirs:{alignSelf:"flex-start",backgroundColor:C.panel,borderBottomLeftRadius:4},messageText:{color:C.white,fontSize:15},messageTime:{color:"#D5C4FF",fontSize:9,marginTop:5,textAlign:"right"},composer:{flexDirection:"row",alignItems:"center",padding:10,gap:8,borderTopWidth:1,borderTopColor:C.line},send:{backgroundColor:C.violet,padding:14,borderRadius:13},sendText:{color:C.white,fontWeight:"800"},aiRow:{paddingHorizontal:12,paddingBottom:8,flexDirection:"row",alignItems:"center",justifyContent:"space-between"},errorToast:{padding:8,backgroundColor:C.panel}
});