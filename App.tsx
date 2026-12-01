import React, { useState } from "react";
import {
  SafeAreaView, View, Text, ScrollView, TouchableOpacity,
  StyleSheet, StatusBar
} from "react-native";

const sections = [
  { title: "القرآن الكريم", icon: "▣" },
  { title: "مكتبة الحديث", icon: "▤" },
  { title: "الأدعية", icon: "🤲" },
  { title: "الزيارات", icon: "☪" },
  { title: "المناجاة", icon: "۞" },
  { title: "الأحراز", icon: "▧" },
  { title: "الصلاة", icon: "☪" },
  { title: "أعمال اليوم", icon: "▣" },
  { title: "متتبع الصلاة", icon: "✓" },
  { title: "عداد الركع", icon: "▥" },
  { title: "المسبحة", icon: "◉" },
];

const services = [
  "أوقات الصلاة", "اتجاه القبلة", "ختم القرآن", "الاستخارة",
  "التقويم الهجري", "رمضان", "اللعب وتعلم", "قوائم التشغيل",
  "اختبر معلوماتك", "دليل الزائر"
];

function Tile({ label, icon, onPress }: { label: string; icon: string; onPress: () => void }) {
  return (
    <TouchableOpacity style={styles.tile} onPress={onPress} activeOpacity={0.75}>
      <View style={styles.iconBox}><Text style={styles.icon}>{icon}</Text></View>
      <Text style={styles.tileText}>{label}</Text>
    </TouchableOpacity>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState("الأقسام");
  const [selected, setSelected] = useState("");

  if (selected) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#F7F9F6" />
        <View style={styles.detailHeader}>
          <TouchableOpacity onPress={() => setSelected("")}><Text style={styles.back}>رجوع ←</Text></TouchableOpacity>
          <Text style={styles.title}>{selected}</Text>
        </View>
        <View style={styles.emptyCard}>
          <Text style={styles.emptyIcon}>✦</Text>
          <Text style={styles.emptyTitle}>مرحباً بك في {selected}</Text>
          <Text style={styles.emptyText}>سيتم تجهيز محتوى هذا القسم في المراحل القادمة.</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F7F9F6" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View>
            <Text style={styles.brand}>زاد المتقين</Text>
            <Text style={styles.subtitle}>رفيقك إلى الطاعة والمعرفة</Text>
          </View>
          <View style={styles.brandMark}><Text style={styles.brandMarkText}>ز</Text></View>
        </View>

        <View style={styles.quoteCard}>
          <Text style={styles.quoteLabel}>وردك اليومي</Text>
          <Text style={styles.quote}>﴿ فَاذْكُرُونِي أَذْكُرْكُمْ ﴾</Text>
          <Text style={styles.quoteRef}>سورة البقرة · ١٥٢</Text>
        </View>

        <View style={styles.sectionHeading}>
          <Text style={styles.heading}>الأقسام</Text>
          <Text style={styles.count}>١١ قسماً</Text>
        </View>
        <View style={styles.grid}>
          {sections.map((item) => (
            <Tile key={item.title} label={item.title} icon={item.icon} onPress={() => setSelected(item.title)} />
          ))}
        </View>

        <View style={styles.sectionHeading}>
          <Text style={styles.heading}>الخدمات</Text>
          <Text style={styles.count}>خدمات يومية</Text>
        </View>
        <View style={styles.grid}>
          {services.map((label, i) => (
            <Tile key={label} label={label} icon={["◷","➤","📖","؟","٢","☾","✣","☷","✧","⌖"][i]} onPress={() => setSelected(label)} />
          ))}
        </View>
        <TouchableOpacity style={styles.aiCard} onPress={() => setSelected("المساعد الذكي")}>
          <View style={styles.aiOrb}><Text style={styles.aiOrbText}>✧</Text></View>
          <View style={{ flex: 1 }}>
            <Text style={styles.aiTitle}>المساعد الذكي</Text>
            <Text style={styles.aiSubtitle}>اسأل وتعلّم في رحاب المعرفة</Text>
          </View>
          <Text style={styles.aiArrow}>‹</Text>
        </TouchableOpacity>
      </ScrollView>

      <View style={styles.bottomNav}>
        {["الرئيسية", "الأقسام", "المحفوظات", "الإعدادات"].map((tab, i) => (
          <TouchableOpacity key={tab} style={styles.navItem} onPress={() => setActiveTab(tab)}>
            <Text style={[styles.navIcon, activeTab === tab && styles.navActive]}>{["⌂","▦","♡","⚙"][i]}</Text>
            <Text style={[styles.navText, activeTab === tab && styles.navActive]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F7F9F6" },
  content: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 28 },
  header: { flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between", marginBottom: 22 },
  brand: { color: "#145D3A", fontSize: 27, fontWeight: "800", textAlign: "right" },
  subtitle: { color: "#718078", fontSize: 13, textAlign: "right", marginTop: 3 },
  brandMark: { width: 48, height: 48, borderRadius: 16, backgroundColor: "#168B55", alignItems: "center", justifyContent: "center" },
  brandMarkText: { color: "white", fontSize: 28, fontWeight: "800" },
  quoteCard: { backgroundColor: "#168B55", borderRadius: 22, padding: 20, marginBottom: 26, alignItems: "center" },
  quoteLabel: { color: "#D9F3E4", fontSize: 13, marginBottom: 10 },
  quote: { color: "white", fontSize: 23, fontWeight: "700", textAlign: "center" },
  quoteRef: { color: "#D9F3E4", fontSize: 12, marginTop: 9 },
  sectionHeading: { flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between", marginBottom: 14, marginTop: 4 },
  heading: { color: "#202923", fontSize: 21, fontWeight: "800" },
  count: { color: "#829087", fontSize: 12 },
  grid: { flexDirection: "row-reverse", flexWrap: "wrap", justifyContent: "space-between", marginBottom: 24 },
  tile: { width: "31.5%", alignItems: "center", marginBottom: 18 },
  iconBox: { width: 68, height: 68, borderRadius: 20, backgroundColor: "white", borderWidth: 1, borderColor: "#DDECE3", alignItems: "center", justifyContent: "center", shadowColor: "#174A31", shadowOpacity: 0.05, shadowRadius: 8, elevation: 2 },
  icon: { color: "#15945A", fontSize: 27, fontWeight: "700" },
  tileText: { color: "#26312A", fontSize: 13, fontWeight: "700", textAlign: "center", marginTop: 8 },
  aiCard: { backgroundColor: "#0F9B5B", borderRadius: 20, padding: 16, flexDirection: "row-reverse", alignItems: "center", marginTop: 4 },
  aiOrb: { width: 43, height: 43, borderRadius: 22, backgroundColor: "white", alignItems: "center", justifyContent: "center", marginLeft: 12 },
  aiOrbText: { color: "#15945A", fontSize: 25 },
  aiTitle: { color: "white", fontSize: 18, fontWeight: "800", textAlign: "right" },
  aiSubtitle: { color: "#DDF6E8", fontSize: 12, textAlign: "right", marginTop: 4 },
  aiArrow: { color: "white", fontSize: 30, marginRight: 8 },
  bottomNav: { flexDirection: "row-reverse", justifyContent: "space-around", backgroundColor: "white", paddingVertical: 10, borderTopWidth: 1, borderTopColor: "#E7EEE9" },
  navItem: { alignItems: "center", minWidth: 65 },
  navIcon: { color: "#89948D", fontSize: 21, fontWeight: "700" },
  navText: { color: "#89948D", fontSize: 11, marginTop: 3 },
  navActive: { color: "#168B55", fontWeight: "800" },
  detailHeader: { padding: 20, flexDirection: "row-reverse", justifyContent: "space-between", alignItems: "center" },
  title: { fontSize: 23, fontWeight: "800", color: "#145D3A" },
  back: { color: "#168B55", fontSize: 15 },
  emptyCard: { margin: 20, marginTop: 60, padding: 28, borderRadius: 22, backgroundColor: "white", alignItems: "center", borderWidth: 1, borderColor: "#E0ECE4" },
  emptyIcon: { color: "#168B55", fontSize: 38, marginBottom: 12 },
  emptyTitle: { fontSize: 19, fontWeight: "800", color: "#253129", textAlign: "center" },
  emptyText: { color: "#77847B", textAlign: "center", marginTop: 10, lineHeight: 22 }
});
