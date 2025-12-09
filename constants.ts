import { Board, Subject, VideoResource, PastPaper } from './types';
import { BookOpen, Calculator, FlaskConical, Atom, Globe, Languages, Code, ScrollText } from 'lucide-react';

export const BOARDS: Board[] = [
  { id: 'faisalabad', name: 'BISE Faisalabad', province: 'Punjab', logo: 'https://picsum.photos/seed/bisefsd/100' },
  { id: 'lahore', name: 'BISE Lahore', province: 'Punjab', logo: 'https://picsum.photos/seed/biselahore/100' },
  { id: 'rawalpindi', name: 'BISE Rawalpindi', province: 'Punjab', logo: 'https://picsum.photos/seed/biserwp/100' },
  { id: 'multan', name: 'BISE Multan', province: 'Punjab', logo: 'https://picsum.photos/seed/bisemultan/100' },
  { id: 'karachi', name: 'BSEK Karachi', province: 'Sindh', logo: 'https://picsum.photos/seed/bsek/100' },
  { id: 'hyderabad', name: 'BISE Hyderabad', province: 'Sindh', logo: 'https://picsum.photos/seed/bisehyd/100' },
  { id: 'sukkur', name: 'BISE Sukkur', province: 'Sindh', logo: 'https://picsum.photos/seed/bisesuk/100' },
  { id: 'peshawar', name: 'BISE Peshawar', province: 'KPK', logo: 'https://picsum.photos/seed/bisepesh/100' },
  { id: 'swat', name: 'BISE Swat', province: 'KPK', logo: 'https://picsum.photos/seed/biseswat/100' },
  { id: 'quetta', name: 'BISE Quetta', province: 'Balochistan', logo: 'https://picsum.photos/seed/biseqta/100' },
  { id: 'fbise', name: 'Federal Board (FBISE)', province: 'Federal', logo: 'https://picsum.photos/seed/fbise/100' },
  { id: 'mirpur', name: 'AJK BISE Mirpur', province: 'AJK', logo: 'https://picsum.photos/seed/ajk/100' },
];

export const GRADES = ['9th Class', '10th Class', '11th Class (1st Year)', '12th Class (2nd Year)'];

export const SUBJECTS: Subject[] = [
  { id: 'math', name: 'Mathematics', icon: Calculator },
  { id: 'physics', name: 'Physics', icon: Atom },
  { id: 'chemistry', name: 'Chemistry', icon: FlaskConical },
  { id: 'biology', name: 'Biology', icon: BookOpen },
  { id: 'english', name: 'English', icon: Languages },
  { id: 'urdu', name: 'Urdu', icon: ScrollText },
  { id: 'islamiat', name: 'Islamiat', icon: BookOpen },
  { id: 'cs', name: 'Computer Science', icon: Code },
  { id: 'pakstudies', name: 'Pak Studies', icon: Globe },
];

// Mock Data Generators
export const getMockVideos = (subjectId: string): VideoResource[] => [
  {
    id: `v1-${subjectId}`,
    title: `Complete Chapter 1 - ${subjectId.toUpperCase()}`,
    channelName: 'Ilm Ki Dunya',
    thumbnailUrl: `https://picsum.photos/seed/${subjectId}1/320/180`,
    videoUrl: 'https://www.youtube.com/results?search_query=class+10+' + subjectId
  },
  {
    id: `v2-${subjectId}`,
    title: 'Important Questions & Guess Paper',
    channelName: 'Sabaq Foundation',
    thumbnailUrl: `https://picsum.photos/seed/${subjectId}2/320/180`,
    videoUrl: 'https://www.youtube.com/results?search_query=class+10+' + subjectId + '+guess+paper'
  },
  {
    id: `v3-${subjectId}`,
    title: 'Full Course Revision One Shot',
    channelName: 'PGC Lectures',
    thumbnailUrl: `https://picsum.photos/seed/${subjectId}3/320/180`,
    videoUrl: 'https://www.youtube.com/results?search_query=pgc+lectures+' + subjectId
  }
];

export const getMockPastPapers = (subjectId: string, boardId: string): PastPaper[] => {
  const years = [2023, 2022, 2021, 2020, 2019];
  return years.map(year => ({
    id: `pp-${year}-${subjectId}`,
    year,
    subject: subjectId,
    board: boardId,
    title: `${subjectId.charAt(0).toUpperCase() + subjectId.slice(1)} Past Paper ${year} (Group 1 & 2)`
  }));
};
