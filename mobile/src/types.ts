import { ImageSourcePropType } from 'react-native';

export type Role = 'renter' | 'host';

export type Listing = {
  id: string;
  title: string;
  area: string;
  address: string;
  price: number;
  monthlyTotal: number;
  moveIn: number;
  score: number;
  type: string;
  beds: string;
  commute: string;
  available: string;
  image: ImageSourcePropType;
  lat: number;
  left: number;
  top: number;
  tags: string[];
  evidence: string[];
  costs: { label: string; amount: number }[];
};

export type DemoProfile = {
  id: string;
  name: string;
  email: string;
  budget: string;
  moveIn: string;
  status: 'New' | 'Reviewing' | 'Viewing';
};
