export interface CountryVote {
  country: string;
  votes: number;
}

export interface VoteRequest {
  name: string;
  email: string;
  country: string;
}

export interface Country {
  country: string;
  capital: string;
  region: string;
  subregion: string;
}
