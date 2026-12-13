// bungie-api-ts declares these as `const enum`, which cannot be used under isolatedModules
// (enforced by `astro check` and by single-file transpilers), so the used members are mirrored here.

export const BungieMembershipType = {
	All: -1,
} as const;

export const DestinyComponentType = {
	Profiles: 100,
	Characters: 200,
	CharacterActivities: 204,
	Collectibles: 800,
	Records: 900,
	SocialCommendations: 1400,
} as const;

export const DestinyRecordState = {
	RecordRedeemed: 1,
	RewardUnavailable: 2,
	ObjectiveNotCompleted: 4,
} as const;

export const DestinyCollectibleState = {
	NotAcquired: 1,
} as const;

export const DestinyStatsGroupType = {
	None: 0,
} as const;
