import { useRef } from 'react';
import {
  Image,
  Linking,
  Pressable,
  ScrollView,
  Text,
  View,
  useWindowDimensions,
  type LayoutChangeEvent,
  type ScrollViewInstance,
} from 'react-native';
import { styles } from './styles';
import type {
  ExperienceEntry,
  SectionKey,
} from './types';

const navigation: { label: string; section: SectionKey }[] = [
  { label: 'Impact', section: 'impact' },
  { label: 'Experience', section: 'experience' },
  { label: 'About', section: 'about' },
  { label: 'Contact', section: 'contact' },
];

const experience: ExperienceEntry[] = [
  {
    company: 'MultiChoice Group (A Canal+ Group company)',
    dates: 'AUG 2022 — PRESENT',
    location: 'Johannesburg, South Africa',
    logo: require('./assets/logos/multichoice-white.png'),
    roles: [
      {
        role: 'Senior Mobile Engineer',
        dates: 'JUL 2025 — PRESENT',
        description:
          'Promoted to a Senior Mobile Engineer role for the MyDStv app, working with React Native day to day. Broader responsibilities include project planning, major business initiatives, Exco insights and mentoring the 2025 Graduate Council.',
        highlights: [
          'MyDStv app achievement: Delivered React Native updates for an app serving more than 2.5 million monthly active users from over 40 African markets.',
          'Improved mobile beta delivery time by 60% and reduced rollback frequency by 80% through Azure DevOps CI/CD automation.',
          'Applied data-sensitive storage choices: AsyncStorage for non-sensitive app data and Keychain for sensitive credentials.',
          'Selected for the eight-member 2025 Graduate Council; mentors seven IT graduates and helps coordinate their cross-team rotations.',
          'Shares technical perspective in senior forums and contributes to technical interviews and app-store releases.',
        ],
        appStoreLinks: [
          {
            label: 'View myDStv on Google Play',
            url: 'https://play.google.com/store/apps/details?id=com.multichoice.mydstv.thiane&hl=en_ZA',
          },
        ],
      },
      {
        role: 'Intermediate Mobile Software Engineer',
        dates: 'AUG 2022 — JUN 2025',
        description:
          'Worked as a Mobile Software Engineer across the SuperSport and MyDStv customer apps. Partnered with project managers, product owners, UI/UX designers and backend engineers from planning through REST API integration, testing and app-store release.',
        highlights: [
          'Built and maintained features for the SuperSport and myDStv apps across Flutter and React Native.',
          'Delivered cross-platform features with Flutter and React Native, including REST API integrations.',
          'Contributed to project discussions, estimations and delivery planning with product and design teams.',
          'Applied test-driven development and unit testing to help keep app changes reliable.',
          'Supported releases to Google Play, the iOS App Store and Huawei AppGallery, and participated in technical interviews.',
        ],
        appStoreLinks: [
          {
            label: 'View SuperSport on Google Play',
            url: 'https://play.google.com/store/apps/details?id=com.supersport.android.phone&hl=en_ZA',
          },
          {
            label: 'View myDStv on Google Play',
            url: 'https://play.google.com/store/apps/details?id=com.multichoice.mydstv.thiane&hl=en_ZA',
          },
        ],
      },

    ],
  },
  {
    company: 'University of South Africa',
    dates: 'OCT 2020 — FEB 2022',
    location: 'Pretoria, South Africa',
    logo: require('./assets/logos/unisa1.png'),
    role: 'Mobile Software Engineer · Contract',
    description:
      'Worked as a Consultant developing a cross-platform Flutter application for Unisa students, staff and alumni. Built the mobile experience using Android Studio and IntelliJ, with a front-end focus and a Firebase-backed backend.',
    highlights: [
      'Biggest achievement: Built the Unisa Student App from the ground up with Flutter.',
      'Developed the app with Flutter for Android and iOS.',
      'Built a front-end experience for students, staff and alumni.',
      'Used Android Studio and IntelliJ for cross-platform development.',
    ],
    appStoreLinks: [
      {
        label: 'View the Unisa Student App on Google Play',
        url: 'https://play.google.com/store/apps/details?id=ac.za.unisa.unisamobile&hl=en',
      },
    ],
  },
  {
    company: 'Top Code',
    dates: 'JAN 2020 — SEP 2020',
    location: 'Centurion, South Africa',
    logo: require('./assets/logos/topcode.png'),
    role: 'Mobile Software Engineer · Full Stack',
    description:
      'Worked on client projects and in-house applications across Flutter, Android and React.js. Built web and mobile experiences with Java and JavaScript, and used MongoDB and Firebase for backend and authentication services.',
    highlights: [
      'Key achievement: Worked on the Live Connected app.',
      'Built client and in-house web applications with React.js.',
      'Developed mobile applications with Flutter and Android.',
      'Used Java, MongoDB and Firebase for backend services and authentication.',
    ],
    appStoreLinks: [
      {
        label: 'View Top Code projects',
        url: 'https://topcode.co.za/projects/',
      },
    ],
  },
  {
    company: 'Accenture',
    dates: 'JAN 2019 — DEC 2019',
    location: 'Bloemfontein, South Africa',
    logo: require('./assets/logos/accenture.png'),
    role: 'Application Support Associate · Application Developer',
    description:
      'Developed Angular web applications daily with HTML, CSS and JavaScript, primarily as a front-end developer. Supported the server-side application using NestJS and Firebase, including team management and role-based authentication for members and administrators.',
    highlights: [
      'Worked as an Software Engineer Intern for Accenture, one of the world’s top consulting firms.',
      'Developed Angular applications with HTML, CSS and JavaScript.',
      'Supported a NestJS server and Firebase database.',
      'Implemented role-based authentication for members and administrators.',
    ],
  },
];

const skills = [
  {
    heading: 'Mobile',
    items: 'React Native, Flutter, Android, Kotlin, Dart',
  },
  {
    heading: 'Web',
    items: 'React, Angular, JavaScript, TypeScript, HTML, CSS',
  },
  {
    heading: 'Backend & data',
    items: 'Node.js, NestJS, Spring Boot, Java, SQL, MySQL, Firebase',
  },
  {
    heading: 'Delivery & quality',
    items: 'Azure DevOps, CI/CD, REST APIs, GraphQL, TDD,  App Store Releases',
  },
];

function openLink(url: string) {
  void Linking.openURL(url).catch((error: unknown) => {
    console.error(`Unable to open link: ${url}`, error);
  });
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <View style={styles.sectionHeading}>
      <Text style={styles.eyebrow}>{eyebrow}</Text>
      <Text accessibilityRole="header" style={styles.sectionTitle}>
        {title}
      </Text>
      {description ? <Text style={styles.sectionDescription}>{description}</Text> : null}
    </View>
  );
}

export default function App() {
  if (typeof document !== 'undefined') {
    document.title = 'neokibe.com';
  }

  const { width } = useWindowDimensions();
  const isWide = width >= 820;
  const scrollRef = useRef<ScrollViewInstance | null>(null);
  const sectionOffsets = useRef<Partial<Record<SectionKey, number>>>({});

  const setSectionOffset = (section: SectionKey) => (event: LayoutChangeEvent) => {
    sectionOffsets.current[section] = event.nativeEvent.layout.y;
  };

  const scrollToSection = (section: SectionKey) => {
    const offset = sectionOffsets.current[section];
    if (offset !== undefined) scrollRef.current?.scrollTo({ y: offset, animated: true });
  };

  return (
    <View style={styles.page}>
      <ScrollView
        ref={scrollRef}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.shell, isWide && styles.shellWide]}>
          <View style={[styles.header, !isWide && styles.headerStacked]}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Back to the top"
              onPress={() => scrollRef.current?.scrollTo({ y: 0, animated: true })}
              style={styles.brand}
            >
              <View style={styles.brandMark}>
                <Text style={styles.brandInitials}>NK</Text>
              </View>
              <View>
                <Text style={styles.brandRole}>NEO KIBE · MOBILE ENGINEER</Text>
              </View>
            </Pressable>
            <View style={styles.nav}>
              {navigation.map((item) => (
                <Pressable
                  accessibilityRole="link"
                  key={item.section}
                  onPress={() => scrollToSection(item.section)}
                  style={styles.navLink}
                >
                  <Text style={styles.navText}>{item.label}</Text>
                </Pressable>
              ))}
            </View>
          </View>

          <View style={[styles.hero, !isWide && styles.heroStacked]}>
            <View style={styles.heroCopy}>
              <View style={styles.availability}>
                <View style={styles.availabilityDot} />
                <Text style={styles.availabilityText}>JOHANNESBURG, SOUTH AFRICA</Text>
              </View>
              <Text accessibilityRole="header" style={[styles.heroTitle, !isWide && styles.heroTitleMobile]}>
                I build mobile{'\n'}experiences people{'\n'}
                <Text style={styles.heroAccent}>love to come back to.</Text>
              </Text>
              <Text style={styles.heroDescription}>
                I’m Neo — a Senior Mobile Engineer from Johannesburg, South Africa working at the intersection of thoughtful
                product design, dependable engineering and real-world scale.
              </Text>
              <View style={styles.heroActions}>
                <Pressable
                  accessibilityRole="link"
                  onPress={() => scrollToSection('contact')}
                  style={styles.primaryButton}
                >
                  <Text style={styles.primaryButtonText}>Get in touch</Text>
                  <Text style={styles.buttonArrow}>↗</Text>
                </Pressable>
                <Pressable
                  accessibilityRole="link"
                  onPress={() => scrollToSection('experience')}
                  style={styles.textButton}
                >
                  <Text style={styles.textButtonLabel}>Explore my work</Text>
                  <Text style={styles.textButtonArrow}>↓</Text>
                </Pressable>
              </View>
            </View>

            <View style={[styles.heroCard, !isWide && styles.heroCardMobile]}>
              <View style={styles.heroCardTop}>
                <Text style={styles.heroCardLabel}>A LITTLE ABOUT MY WORK</Text>
                <Text style={styles.heroCardStar}>✳</Text>
              </View>
              <Text style={styles.heroCardNumber}>8+ YEARS</Text>
              <Text style={styles.heroCardCaption}>
                building reliable, user-focused software across mobile and web
              </Text>
              <View style={styles.heroCardRule} />
              <Text style={styles.heroCardQuote}>
                “Great software should feel simple — even when the problem behind it isn’t.”
              </Text>
              <Text style={styles.heroCardSignature}>ENGINEERING WITH INTENTION</Text>
            </View>
          </View>

          <View
            onLayout={setSectionOffset('impact')}
            style={[styles.impactSection, !isWide && styles.impactSectionMobile]}
          >
            <View style={styles.impactIntro}>
              <Text style={styles.eyebrow}>THE WORK, IN NUMBERS</Text>
              <Text style={styles.impactIntroText}>A few outcomes I’m proud of.</Text>
            </View>
            <View style={styles.impactOutcomes}>
              <View style={[styles.metrics, !isWide && styles.metricsMobile]}>
                <View style={styles.metric}>
                  <Text style={styles.metricValue}>UNISA</Text>
                  <Text style={styles.metricLabel}>Built a student app called Unisa Student from scratch for one of Africa’s biggest universities</Text>
                  <Pressable
                accessibilityRole="link"
                onPress={() => openLink('https://play.google.com/store/apps/details?id=ac.za.unisa.unisamobile&hl=en')}
              >
    
              </Pressable>
                </View>
                <View style={styles.metric}>
                  <Text style={styles.metricValue}>2.5M+</Text>
                  <Text style={styles.metricLabel}>monthly active users supported for the myDStv app for Africa's leading media company, MultiChoice Group</Text>
                </View>
                <View style={styles.metric}>
                  <Text style={styles.metricValue}>60%</Text>
                  <Text style={styles.metricLabel}>faster mobile beta deployments</Text>
                </View>
                <View style={styles.metric}>
                  <Text style={styles.metricValue}>80%</Text>
                  <Text style={styles.metricLabel}>fewer deployment rollbacks</Text>
                </View>
              </View>
              
            </View>
          </View>

          <View onLayout={setSectionOffset('experience')} style={styles.section}>
            <SectionHeading
              eyebrow="WHERE I’VE BEEN"
              title="Experience that ships."
              description="From customer apps at scale to early-stage product work, I bring care to the details and clarity to the collaboration."
            />
            <View style={styles.experienceList}>
              {experience.map((item, index) => (
                <View key={`${item.company}-${item.dates}`} style={styles.experienceCard}>
                  <View style={styles.experienceIndex}>
                    <Text style={styles.experienceIndexText}>
                      {String(index + 1).padStart(2, '0')}
                    </Text>
                  </View>
                  <View style={styles.experienceMain}>
                    <View style={[styles.experienceHeader, !isWide && styles.experienceHeaderStacked]}>
                      <View style={styles.experienceTitleGroup}>
                        <View style={styles.companyTitleRow}>
                          {item.logo ? (
                            <Image
                              source={item.logo}
                              style={styles.companyLogo}
                              resizeMode="contain"
                            />
                          ) : null}
                          <View style={styles.companyTextBlock}>
                            <Text style={styles.company}>{item.company}</Text>
                            {item.role ? <Text style={styles.role}>{item.role}</Text> : null}
                          </View>
                        </View>
                      </View>
                      <View style={styles.experienceMeta}>
                        <Text style={styles.date}>{item.dates}</Text>
                        <Text style={styles.location}>{item.location}</Text>
                      </View>
                    </View>
                    {item.roles ? (
                      <View style={styles.roleTimeline}>
                        {item.roles.map((role, roleIndex) => (
                          <View
                            key={role.role}
                            style={[styles.roleBlock, roleIndex > 0 && styles.roleBlockLater]}
                          >
                            <View
                              style={[styles.roleHeader, !isWide && styles.experienceHeaderStacked]}
                            >
                              <Text style={styles.roleHeading}>{role.role}</Text>
                              <Text style={styles.date}>{role.dates}</Text>
                            </View>
                            <Text style={styles.experienceDescription}>{role.description}</Text>
                            <View style={styles.roleHighlights}>
                              {role.highlights.map((highlight) => (
                                <View key={highlight} style={styles.roleHighlight}>
                                  <View style={styles.roleHighlightDot} />
                                  <Text style={styles.roleHighlightText}>{highlight}</Text>
                                </View>
                              ))}
                            </View>
                            {role.appStoreLinks ? (
                              <View style={styles.appStoreLinkRow}>
                                {role.appStoreLinks.map((link) => (
                                  <Pressable
                                    key={link.url}
                                    accessibilityRole="link"
                                    onPress={() => openLink(link.url)}
                                    style={styles.appStoreLink}
                                  >
                                    <Text style={styles.appStoreLinkText}>{link.label} ↗</Text>
                                  </Pressable>
                                ))}
                              </View>
                            ) : null}
                          </View>
                        ))}
                      </View>
                    ) : (
                      <>
                        <Text style={styles.experienceDescription}>{item.description}</Text>
                        <View style={styles.roleHighlights}>
                          {item.highlights?.map((highlight) => (
                            <View key={highlight} style={styles.roleHighlight}>
                              <View style={styles.roleHighlightDot} />
                              <Text style={styles.roleHighlightText}>{highlight}</Text>
                            </View>
                          ))}
                        </View>
                        {item.appStoreLinks ? (
                          <View style={styles.appStoreLinkRow}>
                            {item.appStoreLinks.map((link) => (
                              <Pressable
                                key={link.url}
                                accessibilityRole="link"
                                onPress={() => openLink(link.url)}
                                style={styles.appStoreLink}
                              >
                                <Text style={styles.appStoreLinkText}>{link.label} ↗</Text>
                              </Pressable>
                            ))}
                          </View>
                        ) : null}
                      </>
                    )}
                  </View>
                </View>
              ))}
            </View>
          </View>

          <View onLayout={setSectionOffset('about')} style={[styles.section, styles.aboutSection]}>
            <SectionHeading
              eyebrow="HOW I THINK"
              title="Good engineering is a team sport."
              description="I enjoy making complex things feel clear — for the people using the product and the people building it. My work spans hands-on mobile development, thoughtful delivery practices and the kind of mentoring that helps a team grow."
            />
            <View style={[styles.skillsGrid, !isWide && styles.skillsGridMobile]}>
              {skills.map((group) => (
                <View key={group.heading} style={styles.skillCard}>
                  <Text style={styles.skillHeading}>{group.heading}</Text>
                  <Text style={styles.skillItems}>{group.items}</Text>
                </View>
              ))}
            </View>
            <View style={[styles.educationPanel, !isWide && styles.educationPanelStacked]}>
              <View style={styles.educationIntro}>
                <Text style={styles.eyebrow}>ALWAYS LEARNING</Text>
                <Text style={styles.educationTitle}>Technology, with a business lens.</Text>
              </View>
              <View style={styles.educationItems}>
                <View style={styles.educationItem}>
                  <Image
                    source={require('./assets/logos/witslogo.png')}
                    style={styles.educationLogo}
                    resizeMode="contain"
                  />
                  <View>
                    <Text style={styles.educationDegree}>Postgraduate Diploma in Business Administration</Text>
                    <Text style={styles.educationSchool}>University of the Witwatersrand - Wits Business School · 2025</Text>
                    <Text style={styles.educationDegree}>Grade: 70.2%</Text>
                  </View>
                </View>
                <View style={styles.educationItem}>
                  <Image
                    source={require('./assets/logos/cut.png')}
                    style={styles.educationLogo}
                    resizeMode="contain"
                  />
                  <View>
                    <Text style={styles.educationDegree}>B-Tech, IT Software Development</Text>
                    <Text style={styles.educationSchool}>Central University of Technology · 2018</Text>
                    <Text style={styles.educationDegree}>Grade: 68%</Text>
                  </View>
                </View>
              </View>
            </View>
          </View>

          <View onLayout={setSectionOffset('contact')} style={styles.contactSection}>
            <View style={[styles.contactPanel, !isWide && styles.contactPanelMobile]}>
              <View style={styles.contactCopy}>
                <Text style={styles.eyebrowLight}>HAVE A GOOD CHALLENGE?</Text>
                <Text accessibilityRole="header" style={styles.contactTitle}>
                  Let’s make something{'\n'}that matters.
                </Text>
                <Text style={styles.contactDescription}>
                  Always glad to connect with thoughtful people building useful things.
                </Text>
              </View>
              <View style={styles.contactActions}>
                <Pressable
                  accessibilityRole="link"
                  onPress={() => openLink('mailto:neokibe5@gmail.com')}
                  style={styles.emailButton}
                >
                  <Text style={styles.emailButtonText}>neokibe5@gmail.com</Text>
                  <Text style={styles.buttonArrow}>↗</Text>
                </Pressable>
                <Pressable
                  accessibilityRole="link"
                  onPress={() => openLink('tel:+27731868217')}
                  style={styles.phoneLink}
                >
                  <Text style={styles.phoneLinkText}>Call: 073 186 8217 ↗</Text>
                </Pressable>
                <Pressable
                  accessibilityRole="link"
                  onPress={() => openLink('https://github.com/neokibe')}
                  style={styles.githubLink}
                >
                  <Text style={styles.githubLinkText}>Github: Find me on GitHub ↗</Text>
                </Pressable>
              </View>
            </View>
          </View>

          <View style={[styles.footer, !isWide && styles.footerStacked]}>
            <Text style={styles.footerText}>© {new Date().getFullYear()} Neo Kibe</Text>
            <Text style={styles.footerText}>Thoughtful software. Built for people.</Text>
            <Pressable
              accessibilityRole="link"
              onPress={() => scrollRef.current?.scrollTo({ y: 0, animated: true })}
            >
              <Text style={styles.backToTop}>Back to top ↑</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

