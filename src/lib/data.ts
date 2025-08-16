import { colors } from "./colors";

export interface Playlist {
  id: string;
  albumId: number;
  title: string;
  color: (typeof colors)[keyof typeof colors];
  cover: string;
  artists: string[];
}

export const playlists: Playlist[] = [
  {
    id: '1',
    albumId: 1,
    title: "Your Name",
    color: colors.blue2,
    cover:
      "https://lh3.googleusercontent.com/uovI8J81hjakuiKnnVMtDHbum2lgfRDsydZAWfL9oIHhCIXvOHaCF33vGRV3rLdCWcsgelBu5dLtrEi4=w544-h544-l90-rj",
    artists: ["RADWIMPS"],
  },
  {
    id: '2',  
    albumId: 2,
    title: "So Far So Good",
    color: colors.purple2,
    cover:
      "https://lh3.googleusercontent.com/uPO5wTii0XwkGKTm9HVJ6FWcE6ffxr0loVVIO1tP4V4cs8025cFzqE6u8OqXHwpIz9GUMN_NJ9UcFtMG=w544-h544-l90-rj",
    artists: ["The Chainsmokers"],
  },
  {
    id: '3',
    albumId: 3,
    title: "Steady Glow",
    color: colors.yellow2,
    cover:
      "https://lh3.googleusercontent.com/7G_oU0wQ_zbSw0HYQIVj9Foi4WrvTHAtxNU_uoBp95NkUeynTkaRYTaHA5VfeqJb9xaTr-Ndkj0ZMT2Z=w544-h544-l90-rj",
    artists: ["In Her Own Words"],
  },
  {
    id: '4',
    albumId: 4,
    title: "Hellboy",
    color: colors.red2,
    cover:
      "https://lh3.googleusercontent.com/BLkxbSg8B4W6dIp93nBLLcXmLhvCluIaJ_h3SndcPDtah7xGbj-O1kW6Kym0zarsT-oUBnK5nVh_2kme=w544-h544-l90-rj",
    artists: ["Lil Peep"],
  },
  {
    id: '5',
    albumId: 5,
    title: "Presenting Martin Garrix",
    color: colors.gray,
    cover:
      "https://lh3.googleusercontent.com/rX971vYCO9IqWQwbDslAk5dTg2lWYPuzihdjcQPvNscqCT5wty05krTSg7seTHo2VWfoap7DfriRwJnB=w544-h544-l90-rj",
    artists: ["Martin Garrix"],
  },

  {
    id: '6',
    albumId: 6,
    title: "emails i can't send fwd:",
    color: colors.yellow3,
    cover:
      "https://lh3.googleusercontent.com/gJdEh00QbNeh9371jAEkGS5CmzNbPLlKR3M_NTqTIgZRkCXASlHwmE1gA-BReLr_ypSlcTxR_tLqrxp8=w544-h544-l90-rj",
    artists: ["Sabrina Carpenter"],
  },
];

export const morePlaylists = playlists.map((item) => ({
  ...item,
  id: item.id + "_more",
}))

export const sidebarPlaylists = playlists.map((item) => ({
  ...item,
  id: item.id + "_side",
}))

export const allPlaylists = [
  ...playlists,
  ...morePlaylists,
  ...sidebarPlaylists,
]

export interface Song {
  id: number;
  albumId: number;
  title: string;
  image: string;
  artists: string[];
  album: string;
  duration: string;
}

export const songs: Song[] = [
  {
    "id": 1,
    "albumId": 1,
    "title": "Nandemonaiya - movie ver.",
    "image": `https://lh3.googleusercontent.com/uovI8J81hjakuiKnnVMtDHbum2lgfRDsydZAWfL9oIHhCIXvOHaCF33vGRV3rLdCWcsgelBu5dLtrEi4=w544-h544-l90-rj`,
    "artists": ["RADWIMPS"],
    "album": "Your Name",
    "duration": "5:45"
  },
  {
    "id": 2,
    "albumId": 1,
    "title": "Theme of Mitsuha",
    "image": `https://lh3.googleusercontent.com/uovI8J81hjakuiKnnVMtDHbum2lgfRDsydZAWfL9oIHhCIXvOHaCF33vGRV3rLdCWcsgelBu5dLtrEi4=w544-h544-l90-rj`,
    "artists": ["RADWIMPS"],
    "album": "Your Name",
    "duration": "4:07"
  },
  {
    "id": 3,
    "albumId": 1,
    "title": "Date",
    "image": `https://lh3.googleusercontent.com/uovI8J81hjakuiKnnVMtDHbum2lgfRDsydZAWfL9oIHhCIXvOHaCF33vGRV3rLdCWcsgelBu5dLtrEi4=w544-h544-l90-rj`,
    "artists": ["RADWIMPS"],
    "album": "Your Name",
    "duration": "4:06"
  },
  {
    "id": 4,
    "albumId": 1,
    "title": "Itomori high school",
    "image": `https://lh3.googleusercontent.com/uovI8J81hjakuiKnnVMtDHbum2lgfRDsydZAWfL9oIHhCIXvOHaCF33vGRV3rLdCWcsgelBu5dLtrEi4=w544-h544-l90-rj`,
    "artists": ["RADWIMPS"],
    "album": "Your Name",
    "duration": "1:52"
  },
  {
    "id": 5,
    "albumId": 1,
    "title": "Dream lantern",
    "image": `https://lh3.googleusercontent.com/uovI8J81hjakuiKnnVMtDHbum2lgfRDsydZAWfL9oIHhCIXvOHaCF33vGRV3rLdCWcsgelBu5dLtrEi4=w544-h544-l90-rj`,
    "artists": ["RADWIMPS"],
    "album": "Your Name",
    "duration": "2:12"
  },
  {
    "id": 1,
    "albumId": 2,
    "title": "Riptide",
    "image": `https://lh3.googleusercontent.com/uPO5wTii0XwkGKTm9HVJ6FWcE6ffxr0loVVIO1tP4V4cs8025cFzqE6u8OqXHwpIz9GUMN_NJ9UcFtMG=w544-h544-l90-rj`,
    "artists": ["The Chainsmokers"],
    "album": "So Far So Good",
    "duration": "2:52"
  },
  {
    "id": 2,
    "albumId": 2,
    "title": "iPad",
    "image": `https://lh3.googleusercontent.com/uPO5wTii0XwkGKTm9HVJ6FWcE6ffxr0loVVIO1tP4V4cs8025cFzqE6u8OqXHwpIz9GUMN_NJ9UcFtMG=w544-h544-l90-rj`,
    "artists": ["The Chainsmokers"],
    "album": "So Far So Good",
    "duration": "3:23"
  },
  {
    "id": 3,
    "albumId": 2,
    "title": "I Love U",
    "image": `https://lh3.googleusercontent.com/uPO5wTii0XwkGKTm9HVJ6FWcE6ffxr0loVVIO1tP4V4cs8025cFzqE6u8OqXHwpIz9GUMN_NJ9UcFtMG=w544-h544-l90-rj`,
    "artists": ["The Chainsmokers"],
    "album": "So Far So Good",
    "duration": "3:06"
  },
  {
    "id": 4,
    "albumId": 2,
    "title": "Channel 1",
    "image": `https://lh3.googleusercontent.com/uPO5wTii0XwkGKTm9HVJ6FWcE6ffxr0loVVIO1tP4V4cs8025cFzqE6u8OqXHwpIz9GUMN_NJ9UcFtMG=w544-h544-l90-rj`,
    "artists": ["The Chainsmokers"],
    "album": "So Far So Good",
    "duration": "3:20"
  },
  {
    "id": 5,
    "albumId": 2,
    "title": "Cyanide",
    "image": `https://lh3.googleusercontent.com/uPO5wTii0XwkGKTm9HVJ6FWcE6ffxr0loVVIO1tP4V4cs8025cFzqE6u8OqXHwpIz9GUMN_NJ9UcFtMG=w544-h544-l90-rj`,
    "artists": ["The Chainsmokers"],
    "album": "So Far So Good",
    "duration": "4:34"
  },
  {
    "id": 1,
    "albumId": 3,
    "title": "Out of Focus",
    "image": `https://lh3.googleusercontent.com/7G_oU0wQ_zbSw0HYQIVj9Foi4WrvTHAtxNU_uoBp95NkUeynTkaRYTaHA5VfeqJb9xaTr-Ndkj0ZMT2Z=w544-h544-l90-rj`,
    "artists": ["In Her Own Words"],
    "album": "Steady Glow",
    "duration": "4:04"
  },
  {
    "id": 2,
    "albumId": 3,
    "title": "Serotonin",
    "image": `https://lh3.googleusercontent.com/7G_oU0wQ_zbSw0HYQIVj9Foi4WrvTHAtxNU_uoBp95NkUeynTkaRYTaHA5VfeqJb9xaTr-Ndkj0ZMT2Z=w544-h544-l90-rj`,
    "artists": ["In Her Own Words"],
    "album": "Steady Glow",
    "duration": "3:31"
  },
  {
    "id": 3,
    "albumId": 3,
    "title": "February Weather",
    "image": `https://lh3.googleusercontent.com/7G_oU0wQ_zbSw0HYQIVj9Foi4WrvTHAtxNU_uoBp95NkUeynTkaRYTaHA5VfeqJb9xaTr-Ndkj0ZMT2Z=w544-h544-l90-rj`,
    "artists": ["In Her Own Words"],
    "album": "Steady Glow",
    "duration": "3:38"
  },
  {
    "id": 4,
    "albumId": 3,
    "title": "Steady Glow",
    "image": `https://lh3.googleusercontent.com/7G_oU0wQ_zbSw0HYQIVj9Foi4WrvTHAtxNU_uoBp95NkUeynTkaRYTaHA5VfeqJb9xaTr-Ndkj0ZMT2Z=w544-h544-l90-rj`,
    "artists": ["In Her Own Words"],
    "album": "Steady Glow",
    "duration": "3:14"
  },
  {
    "id": 5,
    "albumId": 3,
    "title": "Alone with You",
    "image": `https://lh3.googleusercontent.com/7G_oU0wQ_zbSw0HYQIVj9Foi4WrvTHAtxNU_uoBp95NkUeynTkaRYTaHA5VfeqJb9xaTr-Ndkj0ZMT2Z=w544-h544-l90-rj`,
    "artists": ["In Her Own Words"],
    "album": "Steady Glow",
    "duration": "4:26"
  },
  {
    "id": 1,
    "albumId": 4,
    "title": "hellboy",
    "image": "https://lh3.googleusercontent.com/BLkxbSg8B4W6dIp93nBLLcXmLhvCluIaJ_h3SndcPDtah7xGbj-O1kW6Kym0zarsT-oUBnK5nVh_2kme=w544-h544-l90-rj",
    "artists": ["Lil Peep"],
    "album": "Hellboy",
    "duration": "2:58"
  },
  {
    "id": 2,
    "albumId": 4,
    "title": "cobain",
    "image": "https://lh3.googleusercontent.com/BLkxbSg8B4W6dIp93nBLLcXmLhvCluIaJ_h3SndcPDtah7xGbj-O1kW6Kym0zarsT-oUBnK5nVh_2kme=w544-h544-l90-rj",
    "artists": ["Lil Peep", "Lil Tracy"],
    "album": "Hellboy",
    "duration": "2:31"
  },
  {
    "id": 3,
    "albumId": 4,
    "title": "gucci mane",
    "image": "https://lh3.googleusercontent.com/BLkxbSg8B4W6dIp93nBLLcXmLhvCluIaJ_h3SndcPDtah7xGbj-O1kW6Kym0zarsT-oUBnK5nVh_2kme=w544-h544-l90-rj",
    "artists": ["Lil Peep"],
    "album": "Hellboy",
    "duration": "2:19"
  },
  {
    "id": 4,
    "albumId": 4,
    "title": "red drop shawty",
    "image": "https://lh3.googleusercontent.com/BLkxbSg8B4W6dIp93nBLLcXmLhvCluIaJ_h3SndcPDtah7xGbj-O1kW6Kym0zarsT-oUBnK5nVh_2kme=w544-h544-l90-rj",
    "artists": ["Lil Peep", "KirbLaGoop"],
    "album": "Hellboy",
    "duration": "2:46"
  },
  {
    "id": 5,
    "albumId": 4,
    "title": "girls",
    "image": "https://lh3.googleusercontent.com/BLkxbSg8B4W6dIp93nBLLcXmLhvCluIaJ_h3SndcPDtah7xGbj-O1kW6Kym0zarsT-oUBnK5nVh_2kme=w544-h544-l90-rj",
    "artists": ["Lil Peep", "Horsehead"],
    "album": "Hellboy",
    "duration": "4:06"
  },
  {
    "id": 1,
    "albumId": 5,
    "title": "Scared to Be Lonely",
    "image": "https://lh3.googleusercontent.com/rX971vYCO9IqWQwbDslAk5dTg2lWYPuzihdjcQPvNscqCT5wty05krTSg7seTHo2VWfoap7DfriRwJnB=w544-h544-l90-rj",
    "artists": ["Martin Garryx", "Dua Lipa"],
    "album": "Presenting Martin Garrix",
    "duration": "3:41"
  },
  {
    "id": 2,
    "albumId": 5,
    "title": "In The Name of Love",
    "image": "https://lh3.googleusercontent.com/rX971vYCO9IqWQwbDslAk5dTg2lWYPuzihdjcQPvNscqCT5wty05krTSg7seTHo2VWfoap7DfriRwJnB=w544-h544-l90-rj",
    "artists": ["Martin Garrix", "Bebe Rexha"],
    "album": "Presenting Martin Garrix",
    "duration": "3:16"
  },
  {
    "id": 3,
    "albumId": 5,
    "title": "Like I Do",
    "image": "https://lh3.googleusercontent.com/rX971vYCO9IqWQwbDslAk5dTg2lWYPuzihdjcQPvNscqCT5wty05krTSg7seTHo2VWfoap7DfriRwJnB=w544-h544-l90-rj",
    "artists": ["David Guetta", "Martin Garrix", "Brooks"],
    "album": "Presenting Martin Garrix",
    "duration": "3:23"
  },
  {
    "id": 4,
    "albumId": 5,
    "title": "Used To Love",
    "image": "https://lh3.googleusercontent.com/rX971vYCO9IqWQwbDslAk5dTg2lWYPuzihdjcQPvNscqCT5wty05krTSg7seTHo2VWfoap7DfriRwJnB=w544-h544-l90-rj",
    "artists": ["Martin Garrix", "Dean Lewis"],
    "album": "Presenting Martin Garrix",
    "duration": "3:57"
  },
  {
    "id": 5,
    "albumId": 5,
    "title": "There for You",
    "image": "https://lh3.googleusercontent.com/rX971vYCO9IqWQwbDslAk5dTg2lWYPuzihdjcQPvNscqCT5wty05krTSg7seTHo2VWfoap7DfriRwJnB=w544-h544-l90-rj",
    "artists": ["Martin Garrix", "Troye Sivan"],
    "album": "Presenting Martin Garrix",
    "duration": "3:42"
  },
  {
    "id": 1,
    "albumId": 6,
    "title": "Already Over",
    "image": "https://lh3.googleusercontent.com/gJdEh00QbNeh9371jAEkGS5CmzNbPLlKR3M_NTqTIgZRkCXASlHwmE1gA-BReLr_ypSlcTxR_tLqrxp8=w544-h544-l90-rj",
    "artists": ["Sabrina Carpenter"],
    "album": "emails i can't send",
    "duration": "2:50"
  },
  {
    "id": 2,
    "albumId": 6,
    "title": "Nonsense",
    "image": "https://lh3.googleusercontent.com/gJdEh00QbNeh9371jAEkGS5CmzNbPLlKR3M_NTqTIgZRkCXASlHwmE1gA-BReLr_ypSlcTxR_tLqrxp8=w544-h544-l90-rj",
    "artists": ["Sabrina Carpenter"],
    "album": "emails i can't send",
    "duration": "2:44"
  },
  {
    "id": 3,
    "albumId": 6,
    "title": "decode",
    "image": "https://lh3.googleusercontent.com/gJdEh00QbNeh9371jAEkGS5CmzNbPLlKR3M_NTqTIgZRkCXASlHwmE1gA-BReLr_ypSlcTxR_tLqrxp8=w544-h544-l90-rj",
    "artists": ["Sabrina Carpenter"],
    "album": "emails i can't send",
    "duration": "3:09"
  },
  {
    "id": 4,
    "albumId": 6,
    "title": "opposite",
    "image": "https://lh3.googleusercontent.com/gJdEh00QbNeh9371jAEkGS5CmzNbPLlKR3M_NTqTIgZRkCXASlHwmE1gA-BReLr_ypSlcTxR_tLqrxp8=w544-h544-l90-rj",
    "artists": ["Sabrina Carpenter"],
    "album": "emails i can't send",
    "duration": "2:48"
  },
  {
    "id": 5,
    "albumId": 6,
    "title": "things i wish you said",
    "image": "https://lh3.googleusercontent.com/gJdEh00QbNeh9371jAEkGS5CmzNbPLlKR3M_NTqTIgZRkCXASlHwmE1gA-BReLr_ypSlcTxR_tLqrxp8=w544-h544-l90-rj",
    "artists": ["Sabrina Carpenter"],
    "album": "emails i can't send",
    "duration": "2:42"
  },
]