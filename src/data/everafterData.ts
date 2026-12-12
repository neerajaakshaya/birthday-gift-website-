export type OccasionId =
  | 'birthday'
  | 'anniversary'
  | 'love'
  | 'friendship'
  | 'christmas'
  | 'newyear'
  | 'graduation'
  | 'thankyou'
  | 'justbecause';

export type CreationMode = 'animation' | '3d';

export type ExperienceId =
  | 'gift-box-reveal'
  | 'memory-lane'
  | 'love-letter'
  | 'cinematic-story'
  | 'countdown-surprise'
  | 'celebration-experience';

export type ThemeKey = 'blush' | 'midnight' | 'emerald' | 'burgundy' | 'amber' | 'navy' | 'sage' | 'twilight';
export type BackgroundStyle = 'silk' | 'starlight' | 'parchment';
export type TypographyStyle = 'serif' | 'sans' | 'italic';
export type PackageId = 'Essential' | 'Premium' | 'Luxury';

export type CakeDesignId = 'velvet-berry' | 'chocolate-gold' | 'vanilla-funfetti';
export type CharacterChoiceId = 'teddy' | 'bunny' | 'puppy' | 'panda';
export type DecorationStyleId = 'balloons-gold' | 'starlight-pastel' | 'garden-confetti';

export interface FriendWish {
  id: string;
  name: string;
  relationship: string;
  character: CharacterChoiceId;
  message: string;
  voiceUrl?: string;
  voiceName?: string;
  videoUrl?: string;
  videoName?: string;
}

export interface MemoryPhoto {
  id: string;
  src: string;
  filename: string;
  caption: string;
  note?: string;
}

export interface TimelineMilestone {
  year: string;
  title: string;
  subtitle: string;
}

export interface GiftDraft {
  id: string;
  slug: string;
  accessToken?: string;
  passcode?: string;
  occasion: OccasionId;
  mode: CreationMode;
  experience: string;
  templateId?: string;
  templateName: string;
  recipientName: string;
  senderName: string;
  relationship: string;
  specialDate: string;
  greetingHeadline: string;
  letterBody: string;
  extraMessage: string;
  closingMessage: string;
  surpriseTitle?: string;
  surpriseSubtitle?: string;
  cakeDesign?: CakeDesignId;
  characterChoice?: CharacterChoiceId;
  decorationStyle?: DecorationStyleId;
  voiceMessageUrl?: string;
  voiceMessageName?: string;
  friendWishes?: FriendWish[];
  milestones?: TimelineMilestone[];
  memories: MemoryPhoto[];
  hasVideoClip: boolean;
  videoFilename: string;
  videoUrl?: string;
  theme: ThemeKey;
  background: BackgroundStyle;
  typography: TypographyStyle;
  animationStyle: string;
  musicEnabled: boolean;
  song: string;
  packageId: PackageId;
  price: number;
  status: 'published' | 'draft';
  updatedAt: string;
}

export interface OrderRecord {
  id: string;
  recipientLabel: string;
  packageLabel: string;
  modeLabel?: string;
  dateLabel: string;
  amount: number;
  status: 'Paid & Verified' | 'Payment Pending';
}

export interface UserProfile {
  fullName: string;
  email: string;
  notifyOnOpen: boolean;
}

export const IMAGES = {
  heroGiftBox:
    'https://lh3.googleusercontent.com/aida/ALJJyrD7e5p0AHGfzg-geFwNGb8qLflU3sx6qWDrTyuJoRqvadgAnDnRHwvDxACCeUQXi8L3q2TMl8BUYMFLBCmmDdKyKFk8adxoaWKRhLGRtIzikbnJCHPJZfqio8kDh84l-5m3rWQcMb5HqJeBefLKKTjmzn3Nqp2xUfJUfejgszyIWlZons29nOPZ5V-D9gvm4z8MUJ9AzWfzeXr2uLGWo00hrDR_jBEsanRRxdpeWOLcnQPYZB4hmA',
  memoryPhoto1:
    'https://lh3.googleusercontent.com/aida/ALJJyrBHNGe5hx2aNw-jxLg74ANW7b47WXKOzSnxkxUaYbg_-6nA7BC-t7nfJ9XMGw2espa3dcyfxaqkfqSP2J1jMw7ycYPLdjA9tG1qa1_OI8UkVSsRGsGjMDiVpXJV5DYRIXX4p8QZoK4VB0rItY-Mw6T2xXna8mtA1cVdWc9YfgFhg5ZgzZvjID7yL_sCw7Wxr2qH_ytE_xtDXEiPsMbt1IC7LQnNVzmLmZoVEXv1HM_QK7XK4u3WQjU',
  memoryPhoto2:
    'https://lh3.googleusercontent.com/aida/ALJJyrBAJ20Z1wpPFdoGsUi2L_nIPI44_a7R0pztjo0hjTEXU7tEnqqQ4SLer9V8GH1m0N7PtGjAHkW0kjvB1cQDTjltBpETH6oXDWbIr8EZ47dbiaaZjQ1dnOdOCE4rNZidVqOLO6x6EB1lMZ3BjJiCQqCeIbeizzUGi4NiwfQcMLeRb0GN34oWq_H2TnMp3ikD48ah3UgT205GvDadMYgwV9urXpqm8rW0qSKyePdpe1fvbeTI3lHYM29J',
  occasionBirthday:
    'https://lh3.googleusercontent.com/aida/ALJJyrCmm-6UmWRH1B3bsX4Yk1kLvT018WkvOZyqZWTscsk3P5oHLOAByoBpBnZPt7AsRd-sqWm0vwU1YFL1tfgRba1SfJjo61vLwHrfanjMVQ2OzorzbZuAmPHGA86QRfmHBL-FLq7U-mSWFbTClE_3HuxWTXSPl2nOJ7X7WIdlIUjTfuzquFCeFl45-3s0XHez7vz_t1azBap6YKoRgcBYYkGQhdFq8sx3z9TnwvczpHXAiTMBrtQ5EoDmtsEY',
  occasionChristmas:
    'https://lh3.googleusercontent.com/aida/ALJJyrAwoav4K3VcWivcV9z63jqygLuabGNr4aifmKLYx8j9fMkyHIZgVx1i0TWf8xOIO-T9wuMGBC_mANZLS4mlsePY0pDCZZ8nH6Q92Ez89MT16o65espcChOIe0LYwrD4fXNoxUFNGiyinWap5yAfgegg-41PXIHTB3CNiG6xwiaxkJltbT8btLk4fyBQ32PWVAksx2f-ce9wo-Soy53tX941utikQX0zp_pzIxqTS5BnTseRpqW9rU8cbGcrjA',
  occasionNewYear:
    'https://lh3.googleusercontent.com/aida/ALJJyrDJKovVgb5mI8rjhWB5BEgCi7JCgmnRTx-7Dz7KnN-RvCpZbSfU1EH9cHy3qFmma0RpiwOSPyP8oj7_idans5qDmgCB8l1djW4TGK58aiWTEzaf_soKdywYzLdtlaMItVpyb7aq_jLL2pYb0ojGknLm58Sk2rikNgTMMMKBXtxS9CvVXzffjz-ZYrBv2UQ4s_JdYBzG48JvQckv73U2XYBhFRsQHGW-oaJB-FFkRNJ9DvhDrG0Lqf7ol-0',
  occasionAnniversary:
    'https://lh3.googleusercontent.com/aida/ALJJyrAeHo2PS0QCzKKHleRalyh8Ny9eJC3Y2j5OToxdRewDkXJnNn6n4m9Ii0gEqp6jHAQsh2Zv_w96nIy0Dh-qqPhTn7_dd3k3DACE7LgEb7Ksutexd-d-phPA-ofGp3xQ1u6WjQIXRHdo6gPaf3V59E-Xm9GJICEQe5cs3pYOuKpPNqVsO1J7P96MFIuI0GYP4yDIsnlQnVmK5-XYB-fgK5UKcfeqrrTdmvoUoaDhyVYzvQ7R3fMMGYz3hGW_kKLl',
  emotionalComposition:
    'https://lh3.googleusercontent.com/aida/ALJJyrDOfwP12JHmaG-zDb5MLYw3CfoV5_9jWUXFjBPxAyFdxn_zNBsIgtRGAWvHxeDRf5hhwOaPHgx0QLQQdtEcle6bsJEFOp1wqTBvUgYmh9T-H6HYTDeMd_VWT56ZKUqIJULUpvBXAJ_qmX7XHakZ-Ko16kJCrUnVI7_HJYdUI0n9-4d9UvcZYW1lY9b8lL-Px_pDitzFnEuV74Zj9dLSEDUZbKhZb25DMrROhSbzayImtdeApF8bO9D9m5VpUEOT',
  templateVelvetBirthday:
    'https://lh3.googleusercontent.com/aida/ALJJyrA-DFWpW9MBMqULEwLMXrlsJxW4ejnMoKXQtIwA3LtZPcpuStTzyxdehL0MvaP3AMYqmXLNOYCJQs2QgO-HwEYBtJ17Qg6hvsc1f6cG4T9tuAx37cGEsDreVBVBQIRac8DHm5NA9RdEUQkB2wXB_NPMsZhwIdRPSr1idq8FaVXHs4SLyAeTJMooE6vwE2uI3of7vrTUKWUzE4nbQOqJn_zFxtHrE1q0CU2oGGO1FReQbAb8sI_SlJvOo-YMTsLtdGCs2g',
  templateWinterWonderland:
    'https://lh3.googleusercontent.com/aida/ALJJyrAv5HprYu8HJw-ETjhpb3HW5TbrYDDd5RKNerkYz8jbRLPRY_LaVvFWYjiJ-KByPHGyMHMjqCgLn57gerKPhG1Ivh-aYZUrc3Pi3x72MO78VqmpRksNA_SyGuCcL6OPY7JB906Ljrq3qbQJKZj-LqYksr8f19BP3LMBRMi76kUhDzz-BKAh1k4Kg4HOw_CIr5yWuyEThSiBUbYQUTQRqpf907BICgW6lEpLJiq4o49q7rhWEbB2iSAYS4wPGh5HdxQZmac',
  templateMidnightToast:
    'https://lh3.googleusercontent.com/aida/ALJJyrCr6vPzDbff7wvE5M8q-L7ouuzQ6AtWfsExy41eHIsBE1myX93n09t9tRZmi_RhhG619Tu4LjMIKizrV0c4TH1NrD_e-FApr8upJy0TKjnoyEKv0nwoZ289McK7r9WNCvDe41Gnu3ReVUo00RLPO7sgMI92wm49KL_5ifuB4Ho25gkAfbd7vAZRp1GSW5-w-lqbbpBq4WKTnXjsBHCFNL3CEVwMB87R8Y1hnwvUrwVosFrhkrV94JVfxS5CELx1vDA',
  templateEternalRoses:
    'https://lh3.googleusercontent.com/aida/ALJJyrCTBWllEaUshiL-F8fWnvoVsSkeuay71Dq1-ybUyVXqCHltF2SO7mtn-VYplSnrTVz38Vy_XUglqGx7boeL551hsn25xg94fAi5T82ikELjGVSTccby7yxt4IUMfdtcMPFqLLztf8gWsrTaKYwXCjgyddwCCWX8OxOpbn1MST-hz1JGwdhvc9Uy4pF0MEIBd0JlSTlUZ76QDabF144Q5vmRZ-XL_t9ITAzs7xT-rvVtxqwH-hRjG3o3SESjAaNcSLc',
  birthdayGiftReveal:
    'https://lh3.googleusercontent.com/aida/ALJJyrClZYEUCvMQDwE4Lus6Em4O2EJf69ocnghiQRScQEG3LKxKBtGoY-DNTL2k2mne3a1Chcx2Au9L5vXyrD0viSeCoLJ7vafe2NzvwlEK96J-zuonx80lm7myP08TvR51Hb2zX6E9Gnt-246Aq2AocIz2LbUMjepaUufm79Ymo-4xQtsbdcyHrTZWoyvcojVKkPt--UeRzhs7simKh8iKS-RHQNtBSE5vOW2qvGIHfkq_qQ_9T86k0dgf0Aql0ho',
  birthdayCake3d:
    'https://lh3.googleusercontent.com/aida/ALJJyrCVPbirbXfKj2WVsqCVhY0Q9O7JXVCV_9AV_0roFlDTLbx_l0VbJB9gR_6TxTjhUQRwJm4z3Rn7UYbW76JXLrHmcj4YALlA66mrkSiFVxE1Fr1fjp2ocIaDsuRThAmd0umnoN61N2KtrIpbl_2Aud5P3w37X521u88QPvXiSYEUBHOMofpOwpFhITzDi0YZ6md4R_EpmPhTFZAgLk6GHNBO0EYTaA5q67dbr50Tha8sLZ4rhshb0AFfnEg',
  birthdayMemory1:
    'https://lh3.googleusercontent.com/aida/ALJJyrDKaj1CTE00P2CCmMv1lM8o-RE16NbGZzk_4ofCL7EF8_Bov6FfWofsC2TQd63fUrBV2mFaH_irMjwEugMSqy71Dgdssk2UvWW_lm2PqZCminelCA7gTHmITL4PrxsbXpDR7x0BkJLjmDU_HzrlNIX_FUziEe9jg5x0bb4IyJsGbby13sWH1mLSs74QoN9Z2jnnOlQks89HfVBHdOMUyaPYZcx7bSRz4D6AILTO28F-yKq6A_fqu21CpqB_',
  birthdayMemory2:
    'https://lh3.googleusercontent.com/aida/ALJJyrBrHkwMho7WUNYaFTr62THUXMlQ_bC1thjrIXlFoExt2w9POyvedYpzCKHqV5LcTBBEY36-glvAKwV3tfDh6dDBKvHTUN1eGF9S4DTcbdaB03DFkC59zzUV-TOLWL48Dtd6duU-GLkIjK616ypHr3vFw92AkoZl67W_qyuiFXffvdvg9asPEXpb4gjskJ5--FAcLK-TIUpYaPy171Z7YqZ9bb9oxraVgzg3aZCsubPI67YOUt1PZ5hdvEKA',
  birthdayMemory3:
    'https://lh3.googleusercontent.com/aida/ALJJyrCn1jU1q-1ou4mDKAETmM3lRVubLOckIWstdVArAJIPqTGMDc_5oMG13BHMpIH0XwuiAepAbzKnIoW2OBsRqnoOAVKwfRoDyvzTRyaVL4P8KEPQrC3rVJ6fBsLGcsoMTwUggURU9tisnyWt4E9pxq3KYgiTtDdA3SqLPoXllM5tJLmNPdRcia8CnkzgLdHXKk06PKDV6D1ZwHazKp99XgcjDpC3PWRY8cPma010w8ho_inmO2JeXSfbr3Bb',
  christmasTree3d:
    'https://lh3.googleusercontent.com/aida/ALJJyrCj3edgJlJGXd-KvDKoaVd9HutVn4ab7PR-hBCIGIhtdgyn1KWRfsEYdu4V2I4Z8-rnJulffpJ1Zjf0GKu5wVEE0KDPq3wa-vGkN7z-Jl_vqxBQ98nATQfMrEH-I9LEwpAjXxpX6L-oDMm-3nwor_tAabndrQihBIlKF2QNFNbP6-JkX1ElPiU11ok6kL4uFf1ihruTszRJPG-MYc-yqMhLMA-61-vtTf-LbwfqnZZZESrVYQTsAuHLs_Bs',
  christmasMemory1:
    'https://lh3.googleusercontent.com/aida/ALJJyrDM7p8IHYD3ZoBW7pKWzStZIZXyoGlTpXkA9F4qWh-mij3mOf-Kyj71IEBNgbUtDQdIev6snRYMDRPHmvZBAFFg6paO290EH_w-iKJJe31q9XLiNRCmDORJHSabqBp8ttE_ZMyH57SdsKnrBGWg_XZuCc9F78uABR3p9Z4nyfXq0vuAKCKctZn7N9vxQaJ6cGomt7Evpmk0il9iZtmHjG8vSKzhCxg0kYLlM1nQgl7njs0wTl2YvhiLPSnxfA',
  christmasMemory2:
    'https://lh3.googleusercontent.com/aida/ALJJyrC8j5LG7a7V8zj_x03av6jx7ZupzMA1DLEWCr6-n0BiE7_yS7bKYJt4-R5CyWj8MIi1b7K7kja0UMt_LIWIenDlMHBPX56caSRn0NMDNh_8RVpZ2iHjlBzSWnWhkglwlCHOptIIg2KJ21SH88FF_QR9US5OTt4ukEvyn2vZH9l_YlMNrtBLGl69WZSTZq6AnDRG8MRHIh6U4i5uSaMLnumaeJS5_xt3yEKBQSyDegq3dG_kMepCape2EPeqnw',
  christmasMemory3:
    'https://lh3.googleusercontent.com/aida/ALJJyrCKu7AjVWOo5t7c6_PJbgO0PopUVR0b9qxdqBMPwWOuL9zEkr2lfb5z86C8d_xHCSUTNjgd0gpoLb_kZcdRrCFCNzvTzZmJcPsB0T1N3ipZjVEsNjXUqdllGjd8CI6zTgIIrVEUrq5zMYSLFEUJ3ndazTmvYRP7qR6Vy2LSmNfaXz2bAxzKF1_nNRQk7ig5S11YwLoAYp0_T4LtAJHX4JXzFYGBlhcnYfjuzk3nwwqgtc9UBC_q_79GErP24A',
  christmasGift3d:
    'https://lh3.googleusercontent.com/aida/ALJJyrDq28v7LpEgcJXbwgcIzlf_ZNMzGUQOVu7S4jaHygqSwne2kaIVWvddQL1b5_BOFPb_-y7a3mMvhLuHY68hQxZNsJY5TTmHUcpJ-1SaS96CoJa5e71ehSq7SCTpKnrmnfEkm5bnV1Oq8TsTa01CoTsI87w-SD35ejYMC9s4PUwrA1Gleo59u4imVTOTjpBdXPeGCuotyhaeX32hSRM5B0JHzwpg75Byyf3dLnm7diNMF1DJETR-0euHcTrC',
  newyearClock3d:
    'https://lh3.googleusercontent.com/aida/ALJJyrD-AgRPrVfj_GGsB7YyVh_XkZOvC2dcHCKkICUObDOroHvy5zEWjYN6NMWHxCa7g1Q0quNbTNM8hCS9MDOqoQECG6uGvYdhGYNAe9BfK9JAyCt8S_4q9ZiL_rznKk66PUX0xfHIazDRUfBWOSqpP9ZT_Qi0R0KMRIMwd3cWxcgE72ANrrFEnR4d9Mhtjymx8sIdsN87oVrNHURuACpECuGEJ9m7nbuYXAAsgcjS5OL6j-wyGHi015O6vfg',
  newyearMemory1:
    'https://lh3.googleusercontent.com/aida/ALJJyrB58bZd6lHRPzMf__65wsWgyJlQ-4I1IbryA_XRKhBJM6zo7PfIe9v3gw06VPqzo7cqwn9iq68-1X_YKwnkigHvG99_I9EeOCXr4uCT9Mn1ZdPX4k9iHvXXPr7Mj4ybryIvxueUNeivIUKBzVC5xjLgBuPEy3KMSyhlielgEyh1P9CMEh9d49VZ_7sRS3H1A2Cu1EbTFZo397HuBWmv44OaF6BKpKLHiahGoYAEYC8w7RVECd73Y88l9Jo',
  newyearMemory2:
    'https://lh3.googleusercontent.com/aida/ALJJyrCXGWiioL0XUpkueTUI4X2T6MSc3nI6sEyxB3A8kwhoftIN4ZZ2kDLT2jHBm0ar24L6HEPnMGvvtyZgMU8CYNijiSWddAPhtrwgX_48_WX3Ckz66_UTOGY_GSgdDZMkJIqxfETFI4YNJQv6rQ2_jKahQamj_lPwEPt74TAihgPJRgxOrWhLnpnXlZE7mbUog_N7-lc0IG69F56hNMAOQd6PCjXadXilX1EvcegwFNACgQgohrXRmbpq5zM',
  newyearMemory3:
    'https://lh3.googleusercontent.com/aida/ALJJyrBO7CPmH_8lpnK9cqW0RdhwoBX7V4lvthukys8Nut7jdosYPcXHMudNJwXr0UxeIMhQj-3nPK--3J6PkOegWjlUVrPtPKUG8q5c139RwIzljBKKQ1I7rTQCKRqgu8uThzAPPZw4eSWLABSIEAn_wFso6GIXWIycAWnsVh88cOr7mdXBxOiu-4odSaOw8m6WAeAi869gJdQa0zh6ci_Ka8L4s4aCpCRYIt3-u8XMXl4bRoPqLZkfVNkJ-Yc',
  newyearCelebration3d:
    'https://lh3.googleusercontent.com/aida/ALJJyrC3_KmUQG1Xua-4o1uppnz5hUOnyf7S2sKY-a4ybaquqCshh3GlCClujoM9XchZTpueAMiwlu76e3AWNpTdJcGuEON18hJW8jE2StosXKynkXQEH3jCo4San6ddT4cJyvWYfouFGfX7_nnxuY4EySXNYt16__mIvKwe_cVbqHWQKif9rLvlZfDMzQt-QtDXDeaHYAedZXYjDvk-JhJEn7VS1WCIHt7GxrRKVjcfy7zpYcSU-USiveeZtfkGBmTlKqo',
  anniversaryHeartBox3d:
    'https://lh3.googleusercontent.com/aida/ALJJyrB1kQEL6r4w-QimkO77mTILTeezijbMCGd8MAZWnjgnTAGp1hRaHrV6GdJEaUmJSRL8kZhPzEe2ezWrgZMGYRDKKLL62TojcyrXmQZ8maD-dRvBMjkBDt_mO1MLsNMxUvQKQbwFaTSC-DqKOT6R2Fq9WKDTsbRnzWmKVUNrePFMg9YgLcX0jr2eq0n2GiO9IdZ5RxJZjXodmvvmkVct065TQGOle6qKcPa-GJ2orfk_uzPfr4OkhcfJBJ7UKT2LiEzE',
  anniversaryMemory1:
    'https://lh3.googleusercontent.com/aida/ALJJyrD6GPAb6k0VCibLYIsykkASgw-BNPgza_USOB7ZD_GEp_s3zYyDTbsmRwstXd_dgCEcSHw4iqg9PfJpNJ5EaxR9EW9QrHPo0Asl9OorumWPgAMvW-t-nLluZ4vaOA41IE7ztuMbDsDspOKChgNaSMRVawRbJtqxCswvjjTtHKxcn5aYre-nqFnh_tUKnvXD4URFhif81UL41HVZS2r3wG-EKEJEpw-v_hPbCtxZDpfgXf1v8NxAf_zVGAc29Fg',
  anniversaryMemory2:
    'https://lh3.googleusercontent.com/aida/ALJJyrAmE25cQskPvcbyVp7CgXr2g8NsOqMNVZVEaxLLHqBIjnkUDyf7r9Adp_jyH2XaNN2CoXJUyssBnr2OZgkCCA4rBJHK9CezL2udFKjKng5pLTDZP33rkElQam1iHt0pjNRYWv5F-v0cMlxdMLnjuhJ4udxJTCYTvDj0A6OCQzRoMZR2-Fex5hvVjhChfeBBuFt6NysIVX4KR_AWNFjGkByH1ReCguZeq2fOpbxgGrBDS60zLNsL2HcxXJ1w0kVK',
  anniversaryMemory3:
    'https://lh3.googleusercontent.com/aida/ALJJyrAeJ588oHOG_OGdbzg629TdCBwH1f9k7ejTHg_hcOvkTt8TgPlR9XLUPBobjv197LZOHwjU9zax51EdOwyntUfs6Nd5BbDqM5VvktU2Vi6ncUQ5twCrl4qjEkQfShAEvuIkkW7CFI5ZbtFUjWXNiV1c-K8FezJHgvN4YSszEux358qFAfekEsdbe4ptb5O3wmFotYx5v2fY0UlJWUXL2FGkhrB1rvdmyzjykE_RKIb1UUIz1b6M_6xQ9HfFppcY',
};

export interface OccasionMetadata {
  id: OccasionId;
  title: string;
  tagline: string;
  description: string;
  paletteLabel: string;
  theme: ThemeKey;
  isDark: boolean;
  cardBgClass: string;
  badgeClass: string;
  ctaClass: string;
  icon: string;
  heroImage?: string;
  animationHighlights: string;
  threeDHighlights: string;
  defaultSong: string;
  defaultAnimationStyle: string;
  defaultGreeting: (recipient: string) => string;
  defaultLetter: string;
  defaultExtra: string;
  defaultSurpriseTitle: string;
  defaultSurpriseSubtitle: string;
  defaultMilestones: TimelineMilestone[];
}

export const ALL_OCCASIONS: OccasionId[] = [
  'birthday',
  'anniversary',
  'love',
  'friendship',
  'christmas',
  'newyear',
  'graduation',
  'thankyou',
  'justbecause',
];

export const OCCASION_META: Record<OccasionId, OccasionMetadata> = {
  birthday: {
    id: 'birthday',
    title: 'Birthday',
    tagline: 'Pastel Confetti, Cake & Wishes',
    description:
      'Floating balloons, candlelit birthday wishes, animated confetti bursts, and a sculpted 3D cake with interactive candles.',
    paletteLabel: 'Blush & Lavender',
    theme: 'blush',
    isDark: false,
    cardBgClass: 'bg-gradient-to-br from-blush-pink via-soft-lavender to-warm-ivory border-light-outline-variant/60',
    badgeClass: 'bg-light-surface-container-lowest/90 text-light-secondary border-light-outline-variant/50',
    ctaClass: 'bg-light-primary text-light-on-primary',
    icon: 'cake',
    heroImage: IMAGES.occasionBirthday,
    animationHighlights: 'Floating balloons, animated wish cards & confetti shower',
    threeDHighlights: '3D tiered birthday cake, interactive glowing candles & 3D gift box',
    defaultSong: 'Golden Hour Piano',
    defaultAnimationStyle: 'Floating Balloons & Confetti',
    defaultGreeting: (r) => `Happy Birthday, ${r}`,
    defaultLetter:
      'Another luminous trip around the sun filled with laughter, warmth, and unforgettable adventures. Thank you for brightening every single room you walk into.',
    defaultExtra: 'Close your eyes, make a heartfelt wish, and blow out every candle tonight.',
    defaultSurpriseTitle: 'A Weekend Escape & Celebratory Dinner',
    defaultSurpriseSubtitle: 'Two sunlit days planned just for your birthday celebration',
    defaultMilestones: [
      { year: '2019', title: 'First Birthday Toast', subtitle: 'Laughing over midnight slices in tiny apartments.' },
      { year: '2022', title: 'Golden Coast Road Trip', subtitle: 'Windows rolled down singing our favourite songs.' },
      { year: '2026', title: 'Today & Beyond', subtitle: 'The brightest chapter yet begins right now.' },
    ],
  },
  anniversary: {
    id: 'anniversary',
    title: 'Anniversary',
    tagline: 'Velvet Roses & Shared Timelines',
    description:
      'Intimate milestone timelines, wax-sealed love letters, velvet rose petals, and a 3D crystalline heart keepsake.',
    paletteLabel: 'Burgundy & Gold',
    theme: 'burgundy',
    isDark: true,
    cardBgClass: 'bg-burgundy-deep border-champagne-gold/35',
    badgeClass: 'bg-blush-pink/15 text-blush-pink border-champagne-gold/45',
    ctaClass: 'bg-blush-pink text-light-primary',
    icon: 'favorite',
    heroImage: IMAGES.occasionAnniversary,
    animationHighlights: 'Wax-sealed envelope, drifting petals & romantic timeline',
    threeDHighlights: '3D velvet rose pedestal, interlocking gold rings & crystal heart box',
    defaultSong: 'La Vie En Rose',
    defaultAnimationStyle: 'Rose Petals',
    defaultGreeting: (r) => `Happy Anniversary, ${r}`,
    defaultLetter:
      'From our very first rainy walk together to every quiet morning since, thank you for turning ordinary days into my favourite memories.',
    defaultExtra: 'Here is to every milestone we have lived and every decade still ahead.',
    defaultSurpriseTitle: 'Candlelit Chef’s Table & Champagne',
    defaultSurpriseSubtitle: 'Reserved for two this Saturday evening under the city lights',
    defaultMilestones: [
      { year: 'Year 1', title: 'Shared Umbrella', subtitle: 'Where our story quietly began.' },
      { year: 'Year 3', title: 'Keys to Our Home', subtitle: 'Unpacking boxes by candlelight.' },
      { year: 'Today', title: 'Still Falling For You', subtitle: 'Every year richer than the last.' },
    ],
  },
  love: {
    id: 'love',
    title: 'Love',
    tagline: 'Romantic Letters & Blooming Roses',
    description:
      'Passionate crimson typography, floating heart constellations, intimate love notes, and a 3D crystal heart treasure chest.',
    paletteLabel: 'Crimson & Rose',
    theme: 'burgundy',
    isDark: true,
    cardBgClass: 'bg-gradient-to-br from-[#4A0E1C] via-[#6E1730] to-[#2B0812] border-rose-pink/40',
    badgeClass: 'bg-rose-pink/20 text-blush-pink border-rose-pink/45',
    ctaClass: 'bg-blush-pink text-[#4A0E1C]',
    icon: 'volunteer_activism',
    animationHighlights: 'Animated love letter, floating hearts & blooming floral cards',
    threeDHighlights: '3D ruby crystal heart, blooming velvet roses & gilded locket chest',
    defaultSong: 'La Vie En Rose',
    defaultAnimationStyle: 'Floating Hearts & Petals',
    defaultGreeting: (r) => `All My Love, ${r}`,
    defaultLetter:
      'I wanted a quiet little corner of the internet that belongs solely to how deeply you are loved—for the little notes, the gentle patience, and the way you make home feel like a person.',
    defaultExtra: 'No special calendar date needed—just a reminder that you are my favourite part of every day.',
    defaultSurpriseTitle: 'Private Stargazing Picnic for Two',
    defaultSurpriseSubtitle: 'Wool blankets, warm cider, and a handwritten promise',
    defaultMilestones: [
      { year: 'First Spark', title: 'Late Night Conversations', subtitle: 'Hours passing in what felt like minutes.' },
      { year: 'Favourite Memory', title: 'Sunday Slow Dancing', subtitle: 'Music echoing across the kitchen floor.' },
      { year: 'Always', title: 'My Safe Harbour', subtitle: 'Wherever you are is home.' },
    ],
  },
  friendship: {
    id: 'friendship',
    title: 'Friendship',
    tagline: 'Polaroid Stacks & Inside Jokes',
    description:
      'Sunlit polaroid carousels, coffee-date chapters, warm golden confetti, and a 3D rotating gallery of framed friendship memories.',
    paletteLabel: 'Warm Amber & Peach',
    theme: 'amber',
    isDark: false,
    cardBgClass: 'bg-gradient-to-br from-[#FFF4E6] via-[#FFE5CC] to-[#FDF9F6] border-[#D97736]/35',
    badgeClass: 'bg-white/90 text-[#8C4518] border-[#D97736]/35',
    ctaClass: 'bg-[#5C3419] text-white',
    icon: 'diversity_1',
    animationHighlights: 'Swipeable polaroid cards, sunny confetti & friendship jar',
    threeDHighlights: '3D rotating brass photo frames, café lantern & keepsake charm box',
    defaultSong: 'Golden Hour Piano',
    defaultAnimationStyle: 'Sunlit Polaroid Drift',
    defaultGreeting: (r) => `To My Favourite Human, ${r}`,
    defaultLetter:
      'Friends like you turn chaotic weeks into unforgettable stories. Thank you for always picking up on the first ring, cheering the loudest, and keeping every secret safe.',
    defaultExtra: 'Here is to a lifetime of iced coffees, impulsive detours, and laughing until we cry.',
    defaultSurpriseTitle: 'Coffee & Pottery Workshop Day',
    defaultSurpriseSubtitle: 'My treat this weekend—no alarms, just catching up',
    defaultMilestones: [
      { year: 'Chapter 1', title: 'Instant Best Friends', subtitle: 'One shared laugh and we never stopped talking.' },
      { year: 'Chapter 2', title: '2 AM Pep Talks', subtitle: 'Always there with honest advice and warm tea.' },
      { year: 'Forever', title: 'Chosen Family', subtitle: 'Distance never changes what we have.' },
    ],
  },
  christmas: {
    id: 'christmas',
    title: 'Christmas',
    tagline: 'Snowfall, Pines & Fireside Warmth',
    description:
      'Gentle snowfall, ruby and champagne keepsake boxes, a fireside holiday letter, and a 3D decorated pine tree reveal.',
    paletteLabel: 'Emerald, Ruby & Gold',
    theme: 'emerald',
    isDark: true,
    cardBgClass: 'bg-emerald-deep border-champagne-gold/30',
    badgeClass: 'bg-ruby-red text-warm-ivory border-champagne-gold/40',
    ctaClass: 'bg-champagne-gold text-light-on-background',
    icon: 'park',
    heroImage: IMAGES.occasionChristmas,
    animationHighlights: 'Drifting snow, cozy ornament cards & holiday carol soundtrack',
    threeDHighlights: '3D frosted pine tree with glowing baubles, falling snow & ruby gift box',
    defaultSong: 'Winter Nocturne',
    defaultAnimationStyle: 'Soft Snowfall',
    defaultGreeting: (r) => `Merry Christmas, ${r}`,
    defaultLetter:
      'As winter snow settles quietly outside, I wanted to gather our warmest moments together under golden fairy lights. May this season bring deep peace and joy to your home.',
    defaultExtra: 'Wishing you cozy fireside evenings, spiced cocoa, and magic in the air.',
    defaultSurpriseTitle: 'Winter Cabin Getaway Voucher',
    defaultSurpriseSubtitle: 'Three cosy nights by the fireplace in January',
    defaultMilestones: [
      { year: 'Dec 2022', title: 'First Snowfall Walk', subtitle: 'Warm mittens and cinnamon pastries.' },
      { year: 'Dec 2024', title: 'Trimming the Pine', subtitle: 'Old records spinning beside the hearth.' },
      { year: 'Dec 2026', title: 'Warmest Wishes', subtitle: 'Wrapped with love under the tree.' },
    ],
  },
  newyear: {
    id: 'newyear',
    title: 'New Year',
    tagline: 'Midnight Clock & Golden Fireworks',
    description:
      'Midnight countdown excitement, dazzling firework bursts, year-in-review memories, and a 3D gilded clock celebration.',
    paletteLabel: 'Midnight & Gold',
    theme: 'midnight',
    isDark: true,
    cardBgClass: 'bg-midnight-blue border-champagne-gold/35',
    badgeClass: 'bg-light-on-background/70 text-champagne-tint border-champagne-gold/50',
    ctaClass: 'bg-champagne-gold text-light-on-background',
    icon: 'celebration',
    heroImage: IMAGES.occasionNewYear,
    animationHighlights: 'Live midnight countdown, starlight shimmer & firework burst cards',
    threeDHighlights: '3D midnight brass clock tower & interactive firework burst symphony',
    defaultSong: 'Golden Hour Piano',
    defaultAnimationStyle: 'Golden Sparkles',
    defaultGreeting: (r) => `Happy New Year, ${r}`,
    defaultLetter:
      'Looking back at everything this year held, the brightest highlights were every moment shared with you. As the clock strikes midnight, here is to bold dreams and luminous beginnings.',
    defaultExtra: 'Raise a glass to 365 brand-new chapters waiting to unfold.',
    defaultSurpriseTitle: 'Midnight Champagne Rooftop Toast',
    defaultSurpriseSubtitle: 'Front-row seats for the harbour fireworks at 11:45 PM',
    defaultMilestones: [
      { year: 'Spring', title: 'Fresh Horizons', subtitle: 'Stepping boldly into new adventures.' },
      { year: 'Autumn', title: 'Golden Evenings', subtitle: 'Quiet wins worth celebrating.' },
      { year: 'Midnight', title: 'Cheers to Next Year', subtitle: 'The best is still ahead.' },
    ],
  },
  graduation: {
    id: 'graduation',
    title: 'Graduation',
    tagline: 'Laurel Honors & Proud Milestones',
    description:
      'Gilded laurel crests, proud milestone timelines, animated cap-toss confetti, and a 3D mortarboard & rolled diploma.',
    paletteLabel: 'Academic Navy & Gold',
    theme: 'navy',
    isDark: true,
    cardBgClass: 'bg-gradient-to-br from-[#101D36] via-[#1B2E52] to-[#0A1224] border-champagne-gold/40',
    badgeClass: 'bg-champagne-gold/20 text-champagne-tint border-champagne-gold/50',
    ctaClass: 'bg-champagne-gold text-[#0A1224]',
    icon: 'school',
    animationHighlights: 'Animated honor scroll, cap-toss confetti & proud journey gallery',
    threeDHighlights: '3D velvet mortarboard with swinging tassel, ribboned diploma & gold laurel',
    defaultSong: 'Golden Hour Piano',
    defaultAnimationStyle: 'Gold & Navy Cap Toss',
    defaultGreeting: (r) => `Congratulations Graduate, ${r}`,
    defaultLetter:
      'Every late-night library session, every quiet sacrifice, and every ounce of grit brought you to this proud moment. Watching you earn this milestone fills us with immense pride.',
    defaultExtra: 'The tassel was worth the hassle—now go build something extraordinary.',
    defaultSurpriseTitle: 'Celebratory Dinner & Keepsake Watch',
    defaultSurpriseSubtitle: 'To honour every hour of dedication that led you here',
    defaultMilestones: [
      { year: 'Day One', title: 'First Campus Walk', subtitle: 'Fresh notebooks and big ambitions.' },
      { year: 'Finals', title: 'Burning Midnight Oil', subtitle: 'Coffee cups, perseverance, and grit.' },
      { year: 'Class of ’26', title: 'Cap in the Air', subtitle: 'A proud graduate ready for the world.' },
    ],
  },
  thankyou: {
    id: 'thankyou',
    title: 'Thank You',
    tagline: 'Botanical Gratitude & Warm Notes',
    description:
      'Pressed sage botanicals, sincere gratitude cards, sunlit animations, and an interactive 3D sculpted gratitude chest & blooms.',
    paletteLabel: 'Sage & Warm Linen',
    theme: 'sage',
    isDark: false,
    cardBgClass: 'bg-gradient-to-br from-[#EEF5EF] via-[#DCEADF] to-[#FDF9F6] border-[#2E5A44]/30',
    badgeClass: 'bg-white/90 text-[#2E5A44] border-[#2E5A44]/35',
    ctaClass: 'bg-[#2E5A44] text-white',
    icon: 'spa',
    animationHighlights: 'Botanical stationery reveal, floating leaves & gratitude cards',
    threeDHighlights: '3D carved oak gratitude chest, sculpted blossoms & golden fireflies',
    defaultSong: 'Winter Nocturne',
    defaultAnimationStyle: 'Floating Botanical Leaves',
    defaultGreeting: (r) => `With Deepest Gratitude, ${r}`,
    defaultLetter:
      'A simple text message felt far too small for how much your kindness meant. Thank you for showing up when it mattered most and giving so generously of your time and heart.',
    defaultExtra: 'I hope this small keepsake reminds you how genuinely appreciated you are.',
    defaultSurpriseTitle: 'Artisan Tea & Botanical Spa Afternoon',
    defaultSurpriseSubtitle: 'A peaceful afternoon reserved whenever you need a breather',
    defaultMilestones: [
      { year: 'Your Kindness', title: 'Stepping In Without Asking', subtitle: 'Grace that changed everything.' },
      { year: 'Your Support', title: 'Steady & Encouraging', subtitle: 'Turning daunting days into calm ones.' },
      { year: 'Thank You', title: 'Forever Grateful', subtitle: 'Never forgotten.' },
    ],
  },
  justbecause: {
    id: 'justbecause',
    title: 'Just Because',
    tagline: 'Sky Lanterns & Everyday Magic',
    description:
      'Spontaneous twilight warmth, floating sky lanterns, dreamy lyric cards, and a 3D glowing botanical glass terrarium.',
    paletteLabel: 'Twilight & Starlight',
    theme: 'twilight',
    isDark: true,
    cardBgClass: 'bg-gradient-to-br from-[#1E1B38] via-[#2F2859] to-[#141226] border-[#C9A461]/40',
    badgeClass: 'bg-white/10 text-champagne-tint border-champagne-gold/40',
    ctaClass: 'bg-champagne-tint text-[#1E1B38]',
    icon: 'nights_stay',
    animationHighlights: 'Drifting twilight lanterns, kinetic poetry & shimmering stardust',
    threeDHighlights: '3D glass terrarium dome, floating glowing lanterns & surprise chest',
    defaultSong: 'Winter Nocturne',
    defaultAnimationStyle: 'Floating Sky Lanterns',
    defaultGreeting: (r) => `Just Because You Deserve Magic, ${r}`,
    defaultLetter:
      'There does not need to be a holiday on the calendar to tell someone how much light they bring into your life. This little page is simply here to make you smile today.',
    defaultExtra: 'Take a deep breath, listen to the music, and remember you are deeply thought of.',
    defaultSurpriseTitle: 'Surprise Dessert Delivery at Your Door',
    defaultSurpriseSubtitle: 'Your favourite pastries arriving this Friday afternoon',
    defaultMilestones: [
      { year: 'Monday', title: 'You Crossed My Mind', subtitle: 'A small song reminded me of you.' },
      { year: 'Wednesday', title: 'Gathered Our Photos', subtitle: 'Smiled at every single snapshot.' },
      { year: 'Today', title: 'Sent With Warmth', subtitle: 'Just because you make life brighter.' },
    ],
  },
};

export interface TemplateItem {
  id: string;
  name: string;
  slug: string;
  domain: string;
  occasion: OccasionId;
  mode: CreationMode;
  category: 'cute' | 'romantic' | 'minimalist' | 'luxury' | 'cinematic' | 'elegant' | 'interactive';
  categoryLabel: string;
  badge: string;
  description: string;
  image?: string;
  theme: ThemeKey;
  animationStyle: string;
  popularity: number;
  newestOrder: number;
}

export const TEMPLATES_CATALOG: TemplateItem[] = [
  // ================= BIRTHDAY =================
  {
    id: 'bday-anim-confetti',
    name: 'Pastel Confetti & Balloons',
    slug: 'pastel-confetti.everafter',
    domain: 'pastel-confetti',
    occasion: 'birthday',
    mode: 'animation',
    category: 'cute',
    categoryLabel: 'Cute & Playful',
    badge: '2D Animated',
    description: 'Floating pastel balloons, animated greeting typography, confetti bursts & unfolding wish letter.',
    image: IMAGES.occasionBirthday,
    theme: 'blush',
    animationStyle: 'Floating Balloons & Confetti',
    popularity: 95,
    newestOrder: 2,
  },
  {
    id: 'bday-anim-polaroid',
    name: 'Parisian Morning Polaroids',
    slug: 'parisian-morning.everafter',
    domain: 'parisian-morning',
    occasion: 'birthday',
    mode: 'animation',
    category: 'romantic',
    categoryLabel: 'Animated Gallery',
    badge: '2D Editorial',
    description: 'Smoothly animated polaroid photo reel paired with kinetic serif wishes and wax-sealed envelope.',
    image: IMAGES.birthdayMemory1,
    theme: 'blush',
    animationStyle: 'Golden Sparkles',
    popularity: 91,
    newestOrder: 4,
  },
  {
    id: 'bday-3d-cake',
    name: 'Sugar & Sparkle 3D Cake',
    slug: 'make-a-wish-3d.everafter',
    domain: 'make-a-wish-3d',
    occasion: 'birthday',
    mode: '3d',
    category: 'interactive',
    categoryLabel: '3D Cake & Candles',
    badge: 'Interactive 3D',
    description: 'Interactive 3D tiered birthday cake with tap-to-blow-out glowing candles and floating 3D memories.',
    image: IMAGES.birthdayCake3d,
    theme: 'blush',
    animationStyle: '3D Candles & Confetti',
    popularity: 99,
    newestOrder: 1,
  },
  {
    id: 'bday-3d-atelier',
    name: 'Pearlescent 3D Keepsake Box',
    slug: 'pearlescent-3d.everafter',
    domain: 'pearlescent-3d',
    occasion: 'birthday',
    mode: '3d',
    category: 'luxury',
    categoryLabel: '3D Gift Box',
    badge: 'Interactive 3D',
    description: 'Sculpted 3D silk gift box you untie in WebGL alongside candles, balloons, and orbiting photo frames.',
    image: IMAGES.birthdayGiftReveal,
    theme: 'blush',
    animationStyle: '3D Luxury Reveal',
    popularity: 97,
    newestOrder: 3,
  },

  // ================= ANNIVERSARY =================
  {
    id: 'anniv-anim-envelope',
    name: 'Wax-Sealed Love Chronicle',
    slug: 'velvet-chronicle.everafter',
    domain: 'velvet-chronicle',
    occasion: 'anniversary',
    mode: 'animation',
    category: 'romantic',
    categoryLabel: 'Animated Letter',
    badge: '2D Animated',
    description: 'Interactive wax-seal envelope, drifting blush petals, and an animated timeline of your years together.',
    image: IMAGES.templateEternalRoses,
    theme: 'burgundy',
    animationStyle: 'Rose Petals',
    popularity: 96,
    newestOrder: 1,
  },
  {
    id: 'anniv-anim-cinema',
    name: 'Champagne Milestone Film',
    slug: 'milestone-film.everafter',
    domain: 'milestone-film',
    occasion: 'anniversary',
    mode: 'animation',
    category: 'cinematic',
    categoryLabel: 'Cinematic Story',
    badge: '2D Motion',
    description: 'Seamless photographic crossfades synced to La Vie En Rose with gold-foil calligraphic typography.',
    image: IMAGES.anniversaryMemory2,
    theme: 'burgundy',
    animationStyle: 'Golden Sparkles',
    popularity: 90,
    newestOrder: 3,
  },
  {
    id: 'anniv-3d-roses',
    name: 'Eternal 3D Roses & Heart Box',
    slug: 'eternal-roses-3d.everafter',
    domain: 'eternal-roses-3d',
    occasion: 'anniversary',
    mode: '3d',
    category: 'luxury',
    categoryLabel: '3D Romantic Scene',
    badge: 'Interactive 3D',
    description: 'Sculpted 3D velvet roses, interlocking gold rings, and an openable faceted crystal heart keepsake.',
    image: IMAGES.anniversaryHeartBox3d,
    theme: 'burgundy',
    animationStyle: '3D Velvet Rose Orbit',
    popularity: 98,
    newestOrder: 1,
  },
  {
    id: 'anniv-3d-rings',
    name: 'Golden Keepsake Sanctum 3D',
    slug: 'golden-sanctum-3d.everafter',
    domain: 'golden-sanctum-3d',
    occasion: 'anniversary',
    mode: '3d',
    category: 'elegant',
    categoryLabel: '3D Memory Stage',
    badge: 'Interactive 3D',
    description: 'Warm candlelit 3D stage displaying your framed couple portraits around a spinning locket box.',
    image: IMAGES.occasionAnniversary,
    theme: 'burgundy',
    animationStyle: '3D Floating Frames',
    popularity: 93,
    newestOrder: 2,
  },

  // ================= LOVE =================
  {
    id: 'love-anim-sonnet',
    name: 'Crimson Silk Sonnet Card',
    slug: 'crimson-sonnet.everafter',
    domain: 'crimson-sonnet',
    occasion: 'love',
    mode: 'animation',
    category: 'romantic',
    categoryLabel: '2D Greeting Card',
    badge: '2D Animated',
    description: 'Lush deep-rose stationery card with animated heart constellations and unfolding love note.',
    theme: 'burgundy',
    animationStyle: 'Floating Hearts & Petals',
    popularity: 94,
    newestOrder: 1,
  },
  {
    id: 'love-anim-gallery',
    name: 'Soft Petals & Polaroid Reel',
    slug: 'petal-reel.everafter',
    domain: 'petal-reel',
    occasion: 'love',
    mode: 'animation',
    category: 'elegant',
    categoryLabel: 'Animated Gallery',
    badge: '2D Animated',
    description: 'Romantic kinetic typography and softly gliding photo frames wrapped in rose-tinted silk.',
    theme: 'blush',
    animationStyle: 'Rose Petals',
    popularity: 91,
    newestOrder: 2,
  },
  {
    id: 'love-3d-heart',
    name: 'Crystal Heart & Rose Garden 3D',
    slug: 'crystal-heart-3d.everafter',
    domain: 'crystal-heart-3d',
    occasion: 'love',
    mode: '3d',
    category: 'romantic',
    categoryLabel: '3D Heart & Flowers',
    badge: 'Interactive 3D',
    description: 'A glowing 3D ruby crystal heart floating above blooming roses and a clickable velvet jewelry box.',
    theme: 'burgundy',
    animationStyle: '3D Crystal Heart Bloom',
    popularity: 97,
    newestOrder: 1,
  },
  {
    id: 'love-3d-bouquet',
    name: 'Luminous Blossom Chest 3D',
    slug: 'blossom-chest-3d.everafter',
    domain: 'blossom-chest-3d',
    occasion: 'love',
    mode: '3d',
    category: 'luxury',
    categoryLabel: '3D Romantic Gift',
    badge: 'Interactive 3D',
    description: 'Interactive 3D keepsake chest surrounded by orbiting photo medallions and golden rose petals.',
    theme: 'burgundy',
    animationStyle: '3D Golden Petal Swirl',
    popularity: 92,
    newestOrder: 2,
  },

  // ================= FRIENDSHIP =================
  {
    id: 'friend-anim-polaroid',
    name: 'Sunny Polaroid Memory Board',
    slug: 'sunny-polaroids.everafter',
    domain: 'sunny-polaroids',
    occasion: 'friendship',
    mode: 'animation',
    category: 'cute',
    categoryLabel: 'Animated Photos',
    badge: '2D Animated',
    description: 'Warm terracotta and cream animated polaroid snapshots, inside-joke cards & joyful confetti.',
    theme: 'amber',
    animationStyle: 'Sunlit Polaroid Drift',
    popularity: 95,
    newestOrder: 1,
  },
  {
    id: 'friend-anim-coffee',
    name: 'Sunday Coffee Scrapbook',
    slug: 'coffee-scrapbook.everafter',
    domain: 'coffee-scrapbook',
    occasion: 'friendship',
    mode: 'animation',
    category: 'minimalist',
    categoryLabel: '2D Keepsake Card',
    badge: '2D Editorial',
    description: 'Tactile animated kraft-and-linen note cards with animated captions and playful milestone badges.',
    theme: 'amber',
    animationStyle: 'Golden Sparkles',
    popularity: 89,
    newestOrder: 2,
  },
  {
    id: 'friend-3d-frames',
    name: '3D Memory Carousel & Lantern',
    slug: 'memory-carousel-3d.everafter',
    domain: 'memory-carousel-3d',
    occasion: 'friendship',
    mode: '3d',
    category: 'interactive',
    categoryLabel: '3D Photo Frames',
    badge: 'Interactive 3D',
    description: 'Orbiting 3D brass photo frames displaying your real photos around a cozy warm lantern and charm box.',
    theme: 'amber',
    animationStyle: '3D Photo Orbit',
    popularity: 96,
    newestOrder: 1,
  },
  {
    id: 'friend-3d-charms',
    name: 'Golden Keepsake Objects 3D',
    slug: 'keepsake-charms-3d.everafter',
    domain: 'keepsake-charms-3d',
    occasion: 'friendship',
    mode: '3d',
    category: 'cute',
    categoryLabel: '3D Memory Scene',
    badge: 'Interactive 3D',
    description: 'Tactile 3D café mug, spinning polaroid easel, and clickable ribboned box full of shared snapshots.',
    theme: 'amber',
    animationStyle: '3D Charm Carousel',
    popularity: 92,
    newestOrder: 2,
  },

  // ================= CHRISTMAS =================
  {
    id: 'xmas-anim-hearth',
    name: 'Fireside Snowfall Postcard',
    slug: 'fireside-snowfall.everafter',
    domain: 'fireside-snowfall',
    occasion: 'christmas',
    mode: 'animation',
    category: 'elegant',
    categoryLabel: '2D Winter Card',
    badge: '2D Animated',
    description: 'Gentle falling snow, frosted emerald stationery, holiday countdown & unfolding fireside letter.',
    image: IMAGES.templateWinterWonderland,
    theme: 'emerald',
    animationStyle: 'Soft Snowfall',
    popularity: 94,
    newestOrder: 1,
  },
  {
    id: 'xmas-anim-carol',
    name: 'Ruby Ribbon Holiday Album',
    slug: 'ruby-holiday-album.everafter',
    domain: 'ruby-holiday-album',
    occasion: 'christmas',
    mode: 'animation',
    category: 'cinematic',
    categoryLabel: 'Animated Gallery',
    badge: '2D Motion',
    description: 'Cozy animated winter gallery set to Winter Nocturne with glowing fairy-light border transitions.',
    image: IMAGES.christmasMemory1,
    theme: 'emerald',
    animationStyle: 'Soft Snowfall',
    popularity: 90,
    newestOrder: 2,
  },
  {
    id: 'xmas-3d-tree',
    name: '3D Frosted Pine & Present Reveal',
    slug: 'frosted-pine-3d.everafter',
    domain: 'frosted-pine-3d',
    occasion: 'christmas',
    mode: '3d',
    category: 'interactive',
    categoryLabel: '3D Tree & Snow',
    badge: 'Interactive 3D',
    description: 'Interactive 3D snow-dusted Christmas tree with glowing ornaments, falling snow & clickable ruby gift.',
    image: IMAGES.christmasTree3d,
    theme: 'emerald',
    animationStyle: '3D Snowfall & Baubles',
    popularity: 98,
    newestOrder: 1,
  },
  {
    id: 'xmas-3d-gift',
    name: 'Emerald Manor Gift Box 3D',
    slug: 'emerald-manor-3d.everafter',
    domain: 'emerald-manor-3d',
    occasion: 'christmas',
    mode: '3d',
    category: 'luxury',
    categoryLabel: '3D Holiday Box',
    badge: 'Interactive 3D',
    description: 'Tap the champagne bow under the 3D tree to pop open the luxury box and reveal your framed photos.',
    image: IMAGES.christmasGift3d,
    theme: 'emerald',
    animationStyle: '3D Gift Reveal',
    popularity: 95,
    newestOrder: 2,
  },

  // ================= NEW YEAR =================
  {
    id: 'ny-anim-countdown',
    name: 'Midnight Gold Countdown Card',
    slug: 'midnight-countdown.everafter',
    domain: 'midnight-countdown',
    occasion: 'newyear',
    mode: 'animation',
    category: 'cinematic',
    categoryLabel: 'Animated Countdown',
    badge: '2D Animated',
    description: 'Live ticking midnight countdown, animated firework bursts, and a celebratory year-in-review reel.',
    image: IMAGES.templateMidnightToast,
    theme: 'midnight',
    animationStyle: 'Golden Sparkles',
    popularity: 93,
    newestOrder: 1,
  },
  {
    id: 'ny-anim-soirée',
    name: 'Champagne Foil Greeting',
    slug: 'champagne-foil.everafter',
    domain: 'champagne-foil',
    occasion: 'newyear',
    mode: 'animation',
    category: 'luxury',
    categoryLabel: '2D Greeting Card',
    badge: '2D Motion',
    description: 'Animated gold typography on midnight velvet with sparkling starlight transitions and toast note.',
    image: IMAGES.newyearMemory1,
    theme: 'midnight',
    animationStyle: 'Golden Sparkles',
    popularity: 89,
    newestOrder: 2,
  },
  {
    id: 'ny-3d-fireworks',
    name: '3D Midnight Clock & Fireworks',
    slug: 'midnight-fireworks-3d.everafter',
    domain: 'midnight-fireworks-3d',
    occasion: 'newyear',
    mode: '3d',
    category: 'interactive',
    categoryLabel: '3D Fireworks Scene',
    badge: 'Interactive 3D',
    description: 'Interactive 3D gilded clock monument where every tap launches radiant golden firework fountains.',
    image: IMAGES.newyearClock3d,
    theme: 'midnight',
    animationStyle: '3D Firework Symphony',
    popularity: 97,
    newestOrder: 1,
  },
  {
    id: 'ny-3d-toast',
    name: 'Starlight Celebration Box 3D',
    slug: 'starlight-celebration-3d.everafter',
    domain: 'starlight-celebration-3d',
    occasion: 'newyear',
    mode: '3d',
    category: 'luxury',
    categoryLabel: '3D Celebration Stage',
    badge: 'Interactive 3D',
    description: 'Midnight 3D stage with champagne flutes, orbiting memory frames, and celebratory particle bursts.',
    image: IMAGES.newyearCelebration3d,
    theme: 'midnight',
    animationStyle: '3D Midnight Spark',
    popularity: 94,
    newestOrder: 2,
  },

  // ================= GRADUATION =================
  {
    id: 'grad-anim-honors',
    name: 'Laurel Crest Honor Scroll',
    slug: 'laurel-honors.everafter',
    domain: 'laurel-honors',
    occasion: 'graduation',
    mode: 'animation',
    category: 'elegant',
    categoryLabel: '2D Honor Card',
    badge: '2D Animated',
    description: 'Academic navy & gold-foil animated greeting card with cap-toss confetti and milestone journey.',
    theme: 'navy',
    animationStyle: 'Gold & Navy Cap Toss',
    popularity: 93,
    newestOrder: 1,
  },
  {
    id: 'grad-anim-yearbook',
    name: 'Class Yearbook Highlights',
    slug: 'yearbook-highlights.everafter',
    domain: 'yearbook-highlights',
    occasion: 'graduation',
    mode: 'animation',
    category: 'cinematic',
    categoryLabel: 'Animated Gallery',
    badge: '2D Motion',
    description: 'Editorial campus memory gallery with animated pride banners and an unfolding congratulatory letter.',
    theme: 'navy',
    animationStyle: 'Golden Sparkles',
    popularity: 88,
    newestOrder: 2,
  },
  {
    id: 'grad-3d-cap',
    name: '3D Mortarboard & Diploma Stage',
    slug: 'mortarboard-3d.everafter',
    domain: 'mortarboard-3d',
    occasion: 'graduation',
    mode: '3d',
    category: 'interactive',
    categoryLabel: '3D Academic Objects',
    badge: 'Interactive 3D',
    description: 'Interactive 3D velvet mortarboard cap, swinging gold tassel, tied diploma scroll & celebratory confetti.',
    theme: 'navy',
    animationStyle: '3D Cap Toss & Laurel',
    popularity: 96,
    newestOrder: 1,
  },
  {
    id: 'grad-3d-trophy',
    name: 'Gilded Laurel Keepsake 3D',
    slug: 'gilded-laurel-3d.everafter',
    domain: 'gilded-laurel-3d',
    occasion: 'graduation',
    mode: '3d',
    category: 'luxury',
    categoryLabel: '3D Honor Showcase',
    badge: 'Interactive 3D',
    description: 'Rotating 3D graduation crest with framed milestone portraits and an unlockable surprise reveal box.',
    theme: 'navy',
    animationStyle: '3D Trophy Light',
    popularity: 91,
    newestOrder: 2,
  },

  // ================= THANK YOU =================
  {
    id: 'thanks-anim-botanical',
    name: 'Pressed Sage Gratitude Note',
    slug: 'pressed-sage.everafter',
    domain: 'pressed-sage',
    occasion: 'thankyou',
    mode: 'animation',
    category: 'minimalist',
    categoryLabel: '2D Botanical Card',
    badge: '2D Animated',
    description: 'Serene sage-and-linen animated letter with gently floating botanical leaves and heartfelt thanks.',
    theme: 'sage',
    animationStyle: 'Floating Botanical Leaves',
    popularity: 94,
    newestOrder: 1,
  },
  {
    id: 'thanks-anim-sunlit',
    name: 'Sunlit Linen Memory Reel',
    slug: 'sunlit-linen.everafter',
    domain: 'sunlit-linen',
    occasion: 'thankyou',
    mode: 'animation',
    category: 'elegant',
    categoryLabel: 'Animated Gallery',
    badge: '2D Editorial',
    description: 'Warm, unhurried animated photo album paired with handwritten-style appreciation cards.',
    theme: 'sage',
    animationStyle: 'Golden Sparkles',
    popularity: 89,
    newestOrder: 2,
  },
  {
    id: 'thanks-3d-chest',
    name: '3D Botanical Gratitude Chest',
    slug: 'gratitude-chest-3d.everafter',
    domain: 'gratitude-chest-3d',
    occasion: 'thankyou',
    mode: '3d',
    category: 'interactive',
    categoryLabel: '3D Keepsake Chest',
    badge: 'Interactive 3D',
    description: 'Hand-crafted 3D oak & brass keepsake box flanked by sculpted botanical blooms and glowing fireflies.',
    theme: 'sage',
    animationStyle: '3D Firefly Bloom',
    popularity: 95,
    newestOrder: 1,
  },
  {
    id: 'thanks-3d-garden',
    name: 'Sculpted Meadow Conservatory 3D',
    slug: 'meadow-conservatory-3d.everafter',
    domain: 'meadow-conservatory-3d',
    occasion: 'thankyou',
    mode: '3d',
    category: 'luxury',
    categoryLabel: '3D Floral Scene',
    badge: 'Interactive 3D',
    description: 'Openable 3D gratitude box inside a tranquil sunlit ring of framed memories and sculpted blossoms.',
    theme: 'sage',
    animationStyle: '3D Botanical Aura',
    popularity: 91,
    newestOrder: 2,
  },

  // ================= JUST BECAUSE =================
  {
    id: 'jb-anim-lantern',
    name: 'Twilight Lanterns & Poetry',
    slug: 'twilight-lanterns.everafter',
    domain: 'twilight-lanterns',
    occasion: 'justbecause',
    mode: 'animation',
    category: 'romantic',
    categoryLabel: '2D Twilight Card',
    badge: '2D Animated',
    description: 'Warm glowing paper lanterns drifting across deep lavender dusk with an unfolding surprise note.',
    theme: 'twilight',
    animationStyle: 'Floating Sky Lanterns',
    popularity: 95,
    newestOrder: 1,
  },
  {
    id: 'jb-anim-daydream',
    name: 'Stardust Snapshot Reel',
    slug: 'stardust-reel.everafter',
    domain: 'stardust-reel',
    occasion: 'justbecause',
    mode: 'animation',
    category: 'minimalist',
    categoryLabel: 'Animated Gallery',
    badge: '2D Motion',
    description: 'Dreamy animated photo storytelling for spontaneous surprises when no occasion is needed.',
    theme: 'twilight',
    animationStyle: 'Golden Sparkles',
    popularity: 90,
    newestOrder: 2,
  },
  {
    id: 'jb-3d-terrarium',
    name: '3D Illuminated Sky Lanterns',
    slug: 'sky-lanterns-3d.everafter',
    domain: 'sky-lanterns-3d',
    occasion: 'justbecause',
    mode: '3d',
    category: 'interactive',
    categoryLabel: '3D Lantern & Dome',
    badge: 'Interactive 3D',
    description: 'Interactive 3D glowing glass terrarium and floating twilight lanterns with a clickable gift chest.',
    theme: 'twilight',
    animationStyle: '3D Lantern Drift',
    popularity: 96,
    newestOrder: 1,
  },
  {
    id: 'jb-3d-keepsake',
    name: 'Twilight Dream Box 3D',
    slug: 'twilight-dream-3d.everafter',
    domain: 'twilight-dream-3d',
    occasion: 'justbecause',
    mode: '3d',
    category: 'luxury',
    categoryLabel: '3D Keepsake Stage',
    badge: 'Interactive 3D',
    description: 'Velvet starlight gift box surrounded by floating framed photographs and shimmering ember particles.',
    theme: 'twilight',
    animationStyle: '3D Stardust Swirl',
    popularity: 93,
    newestOrder: 2,
  },
];

// Preserved backward-compatible alias
export const BIRTHDAY_TEMPLATES = TEMPLATES_CATALOG.filter((t) => t.occasion === 'birthday');

export const EXPERIENCE_OPTIONS = [
  {
    id: 'gift-box-reveal' as ExperienceId,
    title: 'The Gift Box Reveal',
    description: 'An interactive gift box that opens to reveal photographs, messages and surprises.',
    image: IMAGES.heroGiftBox,
    preferredMode: '3d' as CreationMode,
  },
  {
    id: 'memory-lane' as ExperienceId,
    title: 'The Memory Lane',
    description: 'A visual journey through photographs, meaningful dates and unforgettable moments.',
    image: IMAGES.emotionalComposition,
    preferredMode: 'animation' as CreationMode,
  },
  {
    id: 'love-letter' as ExperienceId,
    title: 'The Love Letter',
    description: 'An animated wax-sealed envelope that opens to reveal a personalised letter.',
    image: IMAGES.templateEternalRoses,
    preferredMode: 'animation' as CreationMode,
  },
  {
    id: 'cinematic-story' as ExperienceId,
    title: 'The Cinematic Story',
    description: 'A movie-like presentation with photographs, music and smooth transitions.',
    image: IMAGES.templateVelvetBirthday,
    preferredMode: 'animation' as CreationMode,
  },
  {
    id: 'countdown-surprise' as ExperienceId,
    title: 'The Countdown Surprise',
    description: 'An interactive celebration countdown that reveals a special surprise.',
    image: IMAGES.newyearClock3d,
    preferredMode: '3d' as CreationMode,
  },
  {
    id: 'celebration-experience' as ExperienceId,
    title: 'The Celebration Experience',
    description: 'A vibrant celebration with occasion-specific 3D or animated effects and music.',
    image: IMAGES.occasionBirthday,
    preferredMode: '3d' as CreationMode,
  },
];

export const PACKAGES: {
  id: PackageId;
  price: number;
  recommended?: boolean;
  features: string[];
}[] = [
  {
    id: 'Essential',
    price: 149,
    features: [
      'Personalised gift website (Animation or 3D)',
      'Names, letter & custom messages',
      'Photo gallery up to 6 memories',
      'Unique shareable link & QR code',
    ],
  },
  {
    id: 'Premium',
    price: 299,
    recommended: true,
    features: [
      'Everything in Essential',
      'Full interactive 3D scenes & 2D animations',
      'Custom background music soundtrack',
      'Up to 12 photo memories & captions',
      'QR code PNG download & WhatsApp share',
    ],
  },
  {
    id: 'Luxury',
    price: 499,
    features: [
      'Everything in Premium',
      'Cinematic lighting & bespoke visual effects',
      'Advanced typography & theme controls',
      'Priority concierge keepsake support',
      'Lifetime private gift hosting',
    ],
  },
];

export const CAKE_DESIGNS: {
  id: CakeDesignId;
  name: string;
  subtitle: string;
  baseHex: string;
  frostingHex: string;
  trimHex: string;
  baseNum: number;
  frostingNum: number;
  trimNum: number;
}[] = [
  {
    id: 'velvet-berry',
    name: 'Blush Velvet & Pearl',
    subtitle: 'Rose buttercream tiers with champagne pearls',
    baseHex: '#FFF0F5',
    frostingHex: '#F4A6C0',
    trimHex: '#E8C17B',
    baseNum: 0xfff0f5,
    frostingNum: 0xf4a6c0,
    trimNum: 0xe8c17b,
  },
  {
    id: 'chocolate-gold',
    name: 'Midnight Cocoa & Gold',
    subtitle: 'Dark velvet ganache with 24k gold trim',
    baseHex: '#3E241C',
    frostingHex: '#6B3E2E',
    trimHex: '#F4CF67',
    baseNum: 0x3e241c,
    frostingNum: 0x6b3e2e,
    trimNum: 0xf4cf67,
  },
  {
    id: 'vanilla-funfetti',
    name: 'Lavender Cream & Confetti',
    subtitle: 'Whipped vanilla tiers with pastel sprinkles',
    baseHex: '#FDF9F6',
    frostingHex: '#D8B4FE',
    trimHex: '#D96B8A',
    baseNum: 0xfdf9f6,
    frostingNum: 0xd8b4fe,
    trimNum: 0xd96b8a,
  },
];

export const CHARACTER_OPTIONS: {
  id: CharacterChoiceId;
  name: string;
  subtitle: string;
  furHex: string;
  accentHex: string;
  furNum: number;
  accentNum: number;
}[] = [
  {
    id: 'teddy',
    name: 'Velvet Teddy Bear',
    subtitle: 'Warm honey bear with champagne bow',
    furHex: '#C68B59',
    accentHex: '#FBE8EE',
    furNum: 0xc68b59,
    accentNum: 0xfbe8ee,
  },
  {
    id: 'bunny',
    name: 'Pearl Lop Bunny',
    subtitle: 'Soft ivory rabbit with blush ears',
    furHex: '#F7EFEA',
    accentHex: '#F4A6C0',
    furNum: 0xf7efea,
    accentNum: 0xf4a6c0,
  },
  {
    id: 'puppy',
    name: 'Golden Puppy',
    subtitle: 'Playful caramel pup with party collar',
    furHex: '#D99B52',
    accentHex: '#9E1B32',
    furNum: 0xd99b52,
    accentNum: 0x9e1b32,
  },
  {
    id: 'panda',
    name: 'Cozy Panda',
    subtitle: 'Classic black & cream bear with gold ribbon',
    furHex: '#F5F2EB',
    accentHex: '#231F20',
    furNum: 0xf5f2eb,
    accentNum: 0x231f20,
  },
];

export const DECORATION_OPTIONS: {
  id: DecorationStyleId;
  name: string;
  subtitle: string;
}[] = [
  {
    id: 'balloons-gold',
    name: 'Pastel Balloons & Gold Ribbon',
    subtitle: 'Floating silk balloons, warm spotlights & golden confetti',
  },
  {
    id: 'starlight-pastel',
    name: 'Starlight & Lavender Mist',
    subtitle: 'Twinkling constellation stars & dreamy twilight glow',
  },
  {
    id: 'garden-confetti',
    name: 'Rose Petals & Party Streamers',
    subtitle: 'Blush petals, sparkling bokeh & festive ribbons',
  },
];

export const DEFAULT_FRIEND_WISHES: FriendWish[] = [
  {
    id: 'wish-1',
    name: 'Maya Lin',
    relationship: 'Best Friend',
    character: 'teddy',
    message:
      'To the person who makes every ordinary coffee run feel like a celebration—may this next year bring you endless joy and peace!',
  },
  {
    id: 'wish-2',
    name: 'Samira & Leo',
    relationship: 'College Crew',
    character: 'puppy',
    message:
      'Happy Birthday! Counting down the days until our next road trip—already packed the snacks and playlists.',
  },
  {
    id: 'wish-3',
    name: 'Aunt Evelyn',
    relationship: 'Family',
    character: 'bunny',
    message:
      'So proud of everything you have blossomed into. Wishing you health, gentle mornings, and dreams coming true.',
  },
];

export const DEFAULT_ACTIVE_GIFT: GiftDraft = {
  id: 'gift-claire-30',
  slug: 'claire-30',
  accessToken: 'ea-claire-demo-2026',
  occasion: 'birthday',
  mode: '3d',
  experience: 'The Gift Box Reveal',
  templateId: 'bday-3d-cake',
  templateName: 'Sugar & Sparkle 3D Cake',
  recipientName: 'Claire Bennett',
  senderName: 'Maya Lin',
  relationship: 'Best Friend',
  specialDate: '2026-10-14',
  greetingHeadline: 'Happy 30th Birthday, Claire',
  letterBody:
    'Thirty luminous years of kindness, laughter, and unforgettable adventures. From late-night tea in tiny apartments to watching the sun rise over Montmartre, thank you for making every ordinary day feel extraordinary.',
  extraMessage: 'Here is to thirty more years of spontaneous dinners and fearless dreams.',
  closingMessage: 'With all my love, Maya Lin',
  surpriseTitle: 'A Weekend Escape to Paris',
  surpriseSubtitle: 'Two nights in Le Marais · November 6–8, 2026',
  cakeDesign: 'velvet-berry',
  characterChoice: 'teddy',
  decorationStyle: 'balloons-gold',
  friendWishes: DEFAULT_FRIEND_WISHES,
  milestones: OCCASION_META.birthday.defaultMilestones,
  memories: [
    {
      id: 'mem-1',
      src: IMAGES.memoryPhoto1,
      filename: 'rooftop.jpg',
      caption: 'Golden hour on the rooftop, Lisbon',
      note: 'That warm October evening when we promised to celebrate every milestone together.',
    },
    {
      id: 'mem-2',
      src: IMAGES.birthdayMemory1,
      filename: 'montmartre.jpg',
      caption: 'Morning pastries in Montmartre',
      note: 'Laughing over warm croissants before our train back home.',
    },
    {
      id: 'mem-3',
      src: IMAGES.memoryPhoto2,
      filename: 'winter_eve.jpg',
      caption: 'Midnight sparklers by the lake',
      note: 'Under a sky full of stars, cheering to the year ahead.',
    },
  ],
  hasVideoClip: false,
  videoFilename: 'No video attached yet',
  theme: 'blush',
  background: 'silk',
  typography: 'serif',
  animationStyle: '3D Candles & Confetti',
  musicEnabled: true,
  song: 'Birthday Music Box',
  packageId: 'Premium',
  price: 299,
  status: 'draft',
  updatedAt: 'Oct 14, 2026',
};

export const INITIAL_CREATIONS: GiftDraft[] = [
  {
    ...DEFAULT_ACTIVE_GIFT,
    id: 'pub-claire-30',
    slug: 'claire-30',
    status: 'published',
    updatedAt: 'Oct 14, 2026',
  },
  {
    ...DEFAULT_ACTIVE_GIFT,
    id: 'pub-julian-elena',
    slug: 'julian-elena',
    occasion: 'anniversary',
    mode: 'animation',
    experience: 'The Love Letter',
    templateId: 'anniv-anim-envelope',
    templateName: 'Wax-Sealed Love Chronicle',
    recipientName: 'Julian & Elena',
    senderName: 'Marcus Vance',
    relationship: 'Partner',
    specialDate: '2026-11-02',
    greetingHeadline: 'Five Years · Elena & Marcus',
    letterBody:
      'Five years ago we shared an umbrella in the autumn rain, and I knew my life had quietly changed forever. Thank you for turning ordinary Tuesdays into my favourite memories.',
    closingMessage: 'Forever yours, Marcus',
    surpriseTitle: 'Candlelit Chef’s Table & Champagne',
    surpriseSubtitle: 'Reserved for two this Saturday evening',
    theme: 'burgundy',
    animationStyle: 'Rose Petals',
    song: 'La Vie En Rose',
    packageId: 'Luxury',
    price: 499,
    status: 'published',
    updatedAt: 'Nov 02, 2026',
  },
  {
    ...DEFAULT_ACTIVE_GIFT,
    id: 'draft-clara',
    slug: 'draft-clara',
    occasion: 'christmas',
    mode: '3d',
    experience: 'The Gift Box Reveal',
    templateId: 'xmas-3d-tree',
    templateName: '3D Frosted Pine & Present Reveal',
    recipientName: 'Grandma Clara',
    senderName: 'Maya Lin',
    relationship: 'Mother',
    specialDate: '2026-12-25',
    greetingHeadline: 'Warm Wishes for Winter',
    theme: 'emerald',
    animationStyle: '3D Snowfall & Baubles',
    song: 'Winter Nocturne',
    packageId: 'Premium',
    price: 299,
    status: 'draft',
    updatedAt: 'Dec 08, 2026',
  },
];

export const INITIAL_ORDERS: OrderRecord[] = [
  {
    id: '#EA-3084',
    recipientLabel: 'Claire Bennett (Birthday)',
    packageLabel: 'Premium Package',
    modeLabel: 'Interactive 3D',
    dateLabel: 'Oct 14, 2026',
    amount: 299,
    status: 'Paid & Verified',
  },
  {
    id: '#EA-2941',
    recipientLabel: 'Julian & Elena (Anniversary)',
    packageLabel: 'Luxury Package',
    modeLabel: 'Animation Experience',
    dateLabel: 'Nov 02, 2026',
    amount: 499,
    status: 'Paid & Verified',
  },
  {
    id: '#EA-3110',
    recipientLabel: 'Grandma Clara (Christmas)',
    packageLabel: 'Draft',
    modeLabel: 'Interactive 3D',
    dateLabel: 'Dec 08, 2026',
    amount: 299,
    status: 'Payment Pending',
  },
];

export const INITIAL_PROFILE: UserProfile = {
  fullName: 'Maya Lin',
  email: 'maya.lin@example.com',
  notifyOnOpen: true,
};

export function getTemplatesForOccasionAndMode(
  occasion: OccasionId,
  mode?: CreationMode
): TemplateItem[] {
  return TEMPLATES_CATALOG.filter(
    (t) => t.occasion === occasion && (!mode || t.mode === mode)
  );
}
