import { isAxiosError } from 'axios';
import type { PublicUserData } from '../model/types';
import $axios from 'shared/api/axios';

export class UserService {

	static getUser = async (userId: string): Promise<PublicUserData | null> => {
		try {
			const response = await $axios.get<PublicUserData>(`users/${userId}`);

			const user = response.data;

			return user;
		} catch (err) {
			if (isAxiosError(err) && err.response?.status === 404) {
				return null;
			}

			throw new Error(`Error getting user data ${err}`);
		}
	};
}
