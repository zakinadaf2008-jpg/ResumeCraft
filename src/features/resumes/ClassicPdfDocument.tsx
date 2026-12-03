import { Document, Link, Page, StyleSheet, Text, View } from '@react-pdf/renderer';
import { prepareClassicResumeData } from './classicViewModel';
import type { ResumeContent } from './types';

interface ClassicPdfDocumentProps {
  title: string;
  content: ResumeContent;
}

const styles = StyleSheet.create({
  page: {
    backgroundColor: '#FFFFFF',
    color: '#21152A',
    fontFamily: 'Helvetica',
    fontSize: 10.5,
    lineHeight: 1.45,
    paddingTop: 38,
    paddingBottom: 38,
    paddingHorizontal: 42,
  },
  header: {
    borderBottomWidth: 1,
    borderBottomColor: '#D8CFD9',
    paddingBottom: 10,
    marginBottom: 14,
  },
  name: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 20,
    lineHeight: 1.2,
    color: '#21152A',
  },
  contactRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 5,
    gap: 8,
  },
  contactItem: {
    fontSize: 9.5,
    color: '#62566A',
  },
  contactLink: {
    fontSize: 9.5,
    color: '#62566A',
    textDecoration: 'underline',
  },
  section: {
    marginBottom: 13,
  },
  sectionHeading: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 9,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: '#62566A',
    borderBottomWidth: 1,
    borderBottomColor: '#D8CFD9',
    paddingBottom: 3,
    marginBottom: 6,
  },
  bodyText: {
    fontSize: 10.2,
    color: '#21152A',
  },
  educationItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 6,
    gap: 12,
  },
  educationMain: {
    flex: 1,
  },
  entryTitle: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 10.5,
    color: '#21152A',
  },
  entrySubtitle: {
    fontSize: 10,
    color: '#62566A',
    marginTop: 1,
  },
  entryYear: {
    fontSize: 9.5,
    color: '#62566A',
  },
  projectItem: {
    marginBottom: 8,
  },
  projectHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    flexWrap: 'wrap',
    gap: 8,
  },
  projectUrl: {
    fontSize: 9,
    color: '#62566A',
    textDecoration: 'underline',
  },
  projectDescription: {
    fontSize: 10,
    color: '#62566A',
    marginTop: 2,
  },
});

export function ClassicPdfDocument({ title, content }: ClassicPdfDocumentProps) {
  const view = prepareClassicResumeData(content);

  return (
    <Document title={title} author={view.displayName} creator="ResumeCraft">
      <Page size="A4" style={styles.page}>
        <View style={styles.header} wrap={false}>
          <Text style={styles.name}>{view.displayName}</Text>
          {(view.contactItems.length > 0 || view.portfolioUrl) && (
            <View style={styles.contactRow}>
              {view.contactItems.map((item, index) => (
                <Text key={`${item}-${index}`} style={styles.contactItem}>
                  {item}
                </Text>
              ))}
              {view.portfolioUrl ? (
                <Link src={view.portfolioUrl} style={styles.contactLink}>
                  {view.portfolioUrl.replace(/^https?:\/\//, '')}
                </Link>
              ) : null}
            </View>
          )}
        </View>

        {view.summary ? (
          <View style={styles.section}>
            <Text style={styles.sectionHeading} minPresenceAhead={40}>
              Professional Summary
            </Text>
            <Text style={styles.bodyText}>{view.summary}</Text>
          </View>
        ) : null}

        {view.education.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionHeading} minPresenceAhead={40}>
              Education
            </Text>
            {view.education.map((entry) => (
              <View key={entry.id} style={styles.educationItem} wrap={false}>
                <View style={styles.educationMain}>
                  <Text style={styles.entryTitle}>{entry.institution || 'Institution'}</Text>
                  {entry.degree ? <Text style={styles.entrySubtitle}>{entry.degree}</Text> : null}
                </View>
                {entry.graduationYear ? (
                  <Text style={styles.entryYear}>{entry.graduationYear}</Text>
                ) : null}
              </View>
            ))}
          </View>
        ) : null}

        {view.skills.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionHeading} minPresenceAhead={40}>
              Skills
            </Text>
            <Text style={styles.bodyText}>{view.skills.join(' · ')}</Text>
          </View>
        ) : null}

        {view.projects.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionHeading} minPresenceAhead={40}>
              Projects
            </Text>
            {view.projects.map((project) => (
              <View key={project.id} style={styles.projectItem}>
                <View style={styles.projectHeader} wrap={false}>
                  <Text style={styles.entryTitle}>{project.name || 'Untitled project'}</Text>
                  {project.displayUrl ? (
                    <Link src={project.displayUrl} style={styles.projectUrl}>
                      {project.displayUrl.replace(/^https?:\/\//, '')}
                    </Link>
                  ) : null}
                </View>
                {project.description ? (
                  <Text style={styles.projectDescription}>{project.description}</Text>
                ) : null}
              </View>
            ))}
          </View>
        ) : null}
      </Page>
    </Document>
  );
}
