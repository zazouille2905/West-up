import { RankingEntry, User, Brand, NFT, Event, Ad } from './types';

export const MOCK_USER: User = {
  id: '1',
  name: 'Zazouille',
  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCwydhjZbjY_DoU_A0deBFwiJcVIt92c2kDXrY3zFRWtX403t2xgjWdqYud9VFu84yjZ06Ut6XTCwoW6FFVaazgMOdDVAma1R32wE9o9cFgAk97GB-11G7PNypFgR7lC35vPr7Eo5oy0rPe_gCGWsMTCwkgVVHg2dnfFyFl8zWZF8wgkoHS3Vv8kBRRmYXpsEH4t67ps_2XLqeiQLfxU7k-uJLt0GDq6yaZThXRWx5rVGpGBKGbpN4k0k2KjoU4cm6Kikqp6N-fCfI',
  level: 18,
  tier: 'RARE',
  balance: 12500,
  xp: 15000,
  nextTierXp: 50000,
  membershipId: 'WQ-5.0-C01',
};

export const RANKINGS: RankingEntry[] = [
  {
    rank: 1,
    user: 'Zazouille',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCoi5auHqFbFz6Qk7uF77IRB6L42fHuXUHpcb46JcOpmQGWXtsomK76BkCQY_ng5k-1OozpZpB1AP4A2DwqGf_9sGJ-4JiEdyABVlslZWuOEy8KZsgzdWSCRlhwHbJazHacEeWq-iheJnW1MZ2pEZ_CCP_fvmuladei8BmpppJ1ILzzgkpmIbW4ocpxmpJOdpYnpYHGvu0pmwAG5ecdYHJ3A6rQGRDX8G5ppOFEuU6KYnIAxdnfWW0mRb0GxsNkBUvVM2HAgii1GGI',
    tier: 'RARE',
    balance: 12500,
  },
  {
    rank: 2,
    user: 'UserX',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCOTBlUndddAg5JQc_882l_StetfdaVoCZJgDmGHB8qPvzS1Ydx1_01V_dUj6VikK-ZSgBGVdu7lWlySOV0zo8dI2HtOx5tNcY7zXM-De09We-IXCJN2_bSYxk0kvXuW6kOIiw0AzL-vmOGX4STTDBX_L3WB9mSQKOfOH8fe5YOYhte0mJInCsWlFjHl3y_YhoZR_HJKxNRvvFEr3JS2m2FAZdS-D_R6aYxRgBXByW5vWazxB6Jyr_SVRZyAhytSnJRqN570E_u3Hw',
    tier: 'PREMIUM',
    balance: 8000,
  },
  {
    rank: 3,
    user: 'UserY',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBWkfMCXdXPkAJI799UyYXxsqOwLYR21I4yP6_JUeUIUQP8aFLxJBdg-sUojU55syWOqEWNrpKQu-pCCLTKJHVAplVuMFXhdVxTSI4nVq4wtAGT3nPGl3IEWV17UKZUfwPQ3OtP3JW9Y7gqdo0OD63APybU90rn8poB4cFOcZ6Ah--dImr25w4l6wwkUr86jVlZpJ9lsUdaZNts_LOnXXcCKuRta5d7j58J5tWQ4qQGzYypj7aihS8mk9d8zmoxzaoka7naChtPpeo',
    tier: 'ULTRA RARE',
    balance: 6500,
  },
];

export const BRANDS: Brand[] = [
  { name: 'ZARA', logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCijSG0XxETH_IT-Zo5f60aoP_EZ2b2V4vmtzgFOHMbURPA9KEy9qvQiPZ8V54TJlP0LaZirgBQfKWAiawzElgUWo_FM54kDJ6S2x1RPLl0qUIXTEkm2yYXSEiRDurGbqUO-lDKmdT4ox_RAXD7OeeU3Bw-G4jgbiUcYi4Huf-kUth5S9hVmS0mnXk4X12QCtcgAQH8iaLGOyfVf2PqKuegI34CwKoONKIMKx-zRWD8N-4MB5WtWuK55QLI9aB0dxSBgYdG0J_VBh4' },
  { name: 'NIKE', logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuATdhP3i77wYuGp2UALaFL_I2k80nfKowZG4bdfRgD4McF7MmcFeEoA4WYWK1FDAxOgNXIxkO7cN5SBGsGqnsyye7Cxfj6vs0H-YoGkpN9F-pPhPjg-fvBase9uBbGYOw6GQCD6ztX6fKlVPl8elRL9mgjFUr4lGgblrpQjUDCYJBqG4ImvI6sW1fx-Tf7Irq1fBZV7foNiWNeHWx8rkOaLhy9MpCN5A1aZR3LjQy3IqXfFGVk6KI5BBYPrai7MkP-yS8DljIl5Pko' },
  { name: 'LACOSTE', logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCYnJrrtoGyfsQu3eKiHmeyhysz9kwa4vaD2QERPeRYgwDh_ff5nz9N0fg8GxnTZjFKRgygzJ6SaJ23VQ5WI5DPVty3hqm_jyO2IFOmlOSOXCL776ENLmDQcUtOr-VDBv-8yqGrHVkt91mfEzvRNyz9r4Z5GeAmj9fpxcTPwVNrN60dgl5tFHKWz72cGimN8lVl-J8Z8tXw7ASkAPwT2KAAdbCVscI1vwWewAdsimyVu8d6gZOcgKjtsJpbJ7gm0Ua41SINX11JkE8' },
];

export const NFTS: NFT[] = [
  { id: '1', name: 'Limited Edition Jacket', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB-mL0n2QpiDlHwuLiNyZMJKjLOa_BxIJ7QKEBYM2VYE_YVphPBr-57zs7_6dshzu3V5oEitciNjEUyf-uuH7JlkcW_--hiExfOaiE-S8ynFnMAMM5kP7awxDWMN1dCglFWst4N365I9S5WIyoRWuLhhajcT2J1vgFuIrgQo8fdJvVf-6tcEAg0vNh_R8tZkW4u6A9_zxAWHnGwi-9Geu86RDx0COxoZ1B7MYHXBS8p7hVMboICMTmEyi34jHofMHxm7uyrKvN5jtM', status: 'Verified by Brand' },
  { id: '2', name: 'Tech Runner 3000', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAYiKcwrYB8odr_ldwaulEfGLKN1MCj3eHA1pTyiOA2aoo4byJ_rHzjDV2b88dlHkze3SbwWnWkrC-gkZoDzHMhMSdlOVgJMYxJNwPYXCiIj0X0HsFJ97iH6Sl9uWLWVK-m709uJHsknMRwRrx6HPEZZzazY_BIPf2SUe4uLLZZGfTiuMcDsrnOjTygG6JhtLasbeAMpPmq5xJ_bJXwbN5pbhj5ho_RExSpcZ8_8e3lN5t-JP5WFAni0xrilQSuLTusy8CqRh96t2Q', status: 'Verified by Brand' },
];

export const EVENTS: Event[] = [
  {
    id: '1',
    title: "NIKE @ L'ATRIUM",
    subtitle: '15% Premium, 30% Ultra Rare',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC8VrmKFSevR_H8-TTnZPl-krucJsV0um_32U7W96PC7PBsoBRahSX708w4SiAyudjS0Y7lKJkBnlHrffT9KoVSnzvE2P8GMFg7qDyxvmI16JTEDhVNC-Ko7qhYj3DWavpoIS4Tpg68yKOzvlGue9aOEHH_AT4thVtvc83qfDL7IEVsZ9tIabCi1Kpb-kaOkOePnhQUwXVlTjzzeICaWmmCDtkr_Wt6NrhQVXpdRhXSydPneIAQGKh4pPO47ksqHngJGeG_EO0nlQg',
    isFeatured: true,
  },
  {
    id: '2',
    title: 'ZARA @ PLACE DE FRANCE',
    subtitle: 'Nouveautés seconde main',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAjYP7jKwctgtANWdaB5nW0f-SKlsYHplZZdrP7StZWYIIrApBbOzDkCgCP0N9e5T_IuZ8evVAUq9Lg3rJ4M5vSFmEIOORARuq6-9XV0xGs39VuISm0dpa10oKDp3pN8Y_h6Ya230v43V0MKgXvkPFtN-9updwRIiZAXh08Kxv2vNhKfId-Zj-9cAcnFX770SJ9WaMdAEc9MgOVhYK89kS-EZ8IxQiy0zihogC0yyJlHeLIKl8oPdw09oewkhEDEzaGHoGTNzVLMhI',
  },
];

export const ADS: Ad[] = [
  { id: '1', title: 'Sac Vintage Cuir', price: 120, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBO7y-zAgkZNZwwZE3KUD2QySVF5AVFcl-HDo1Dsqp_Dve2KECZDSz_IkA0ypZ7-h1Stb590d1bAN13GLEl8ZfkzE-v3vdwiaPgrwhGog4YGglG0SRNulQv83WLsD6uTG4_YIWD49dnvagE3fh-C4AtKb8ezZ0182Kakf1M7e_hEFSx9cYE9IhE7_1JYLWLKe3ebBPBqakTbO893rWPJjPw61UGHvVoGmzdG7zC2tIRo_u8TwJzdPsBv-NwBYN-RnrWaJ2HaLo0ScM' },
  { id: '2', title: 'T-shirt Premium', price: 45, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBy2zfAybg2NDA-CsPEBqCDAj20-dCOxE6UfH6b4bTelvHSilc-7_Sw1YtnWXQZJDmszwt53n_f4teAjqEGDWQDjM81I_dLFzhuWH28VAkE-yGnRQC6vwguEQ5WxZgO8sPs3YbeD3EKYOAFIdEOi72pSJZQl-g8_eoVw765R2kMPh1kbThBdEkdsRkRmMdaIpTd2MemSHpClEkIw-abXlPzQnm_eGLVOXt5zdDf-GokP_g0q3s8kmaW40Ri0Tr0pkGt1yCDvIMoLvI' },
  { id: '3', title: 'Sneakers Limited', price: 290, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCzmUOSOtmIyTyyZDMj0qZpp1QxhQzh8KNo97DwUEnCjVgTiajpOR915v2KZaWgxj9WgA5zLVz46F-a8r1LCt-wpL7RkwVGwVMzH4r3DQRFnI9kI3OOZoK5NTV-0saBnbD_efo7b1R7d6NyDnnvhNTJ64UfGkKghavcfO_Pu4k6tCRxT81BjCb3h0WOmFse0fesOyY0ds2XzO3oMeTCiZ4Qx-hfu2evT5DWCVsCkG0SAip_6P9sJIPdGDhspbqzlJ_w-NqiFTEmo7g' },
  { id: '4', title: 'Montre Classique', price: 175, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB0pUbPbAtKs-hzqmizniDcHSYSkBqj2rPM9eW_67OGUOvh6UtLFrdTH55hDMxQVnerYPdWnkasNxGlixDlwkF88s_4Ys4nB5J117AosC2k8FV7iv3Ub7lNFOzgRgzDrDu9coixkoTjGQszDo_Ce0znUxYn2JcHcAD4BuD9QDHIRb2o6lg6Mcc1Cl6CooOpqcEqyCZWj7Lf62jDAc9H2mExFRuOximinpCdY69G_UKdFepuD4UQBbDhghUsThYFkX7WspP3MRFfQrA' },
];
