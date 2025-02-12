import { Gender } from './enums';
import axios from 'axios';

export function replacementValues(content: string, replacements: any): string {
  for (const current in replacements) {
    if (replacements.hasOwnProperty(current)) {
      const searchRegExp = new RegExp('{{' + current + '}}', 'g');
      content = content.replace(searchRegExp, replacements[current]);
    }
  }
  return content;
}

export function shortName(fullName: string) {
  if (fullName.substring(0, fullName.indexOf(' ')) === '') {
    return fullName;
  } else {
    return fullName.substring(0, fullName.indexOf(' '));
  }
}

export interface SimplifiedCitizen {
  account_code: string;
  phone_number: number;
  identification: string | null;
  expedition_date: Date | null;
  full_name: string;
  leader_phone_number: number;
  invitation_phone_number: number;
  new_inviter: number | null;
  inviter_full_name: string;
  email: string;
  age: number;
  guild: string;
    // gender : Gender;
  neighborhood: string;
  temporal_neighborhood: string;
  commune: string;
  //   state : string | null,
  city: string | null;
  registration_completed: boolean;
  bulk_share_multilevel_unique_url: '';
  created: string;
  allow_broadcast: boolean;
  candidacy_type: string;
  candidacy_city: string;
  candidacy_city_cleaned: string;
  candidacy_state: string;
  candidacy_state_cleaned: string;
  candidacy_dream_or_motivation: string;
  candidacy_main_project_proposal: string;
  candidacy_why_independientes: string;
  candidacy_application_type: string;
  candidacy_temporal_city: string;
}

export function cleanIdentification(identification: string): number {
  console.log('ID TO CLEAN ' + identification);

  identification = identification
    .replaceAll(' ', '')
    .replaceAll('.', '')
    .replaceAll("'", '')
    .replaceAll('´', '')
    .replaceAll(',', '')
    .toLowerCase()
    .replaceAll('cc', '');

  console.log('ID CLEANED ' + identification);

  return parseInt(identification);
}

export function cleanEmail(email: string): string {
  return email.replaceAll(' ', '');
}

export function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export async function deductGenderByName(fullName: string): Promise<Gender | null> {
  let shortName = fullName;

  if (fullName.indexOf(' ') !== -1) {
    shortName = fullName.substring(0, fullName.indexOf(' '));
  }

  let whatsappMessagesByPhoneResponse = await axios
    .get(
      `https://api.genderize.io/?name=${shortName}&country_id=CO`,
      // `${ACCOUNT_WHATSAPP_KEYS[this.ACCOUNT_CODE]['WATI_DOMAIN']}${this.WATI_API_GET_MESSAGES_PATH}${phoneNumber}`,
      {
        timeout: 1000,
        headers: {
          'Content-Type': 'application/json',
        },
      },
    )
    .catch((err) => {
      console.log(err);
      console.log('errorrrrrrrrrrrrrr');
      return null;
    });

  if (!whatsappMessagesByPhoneResponse.data) {
    return Gender.OTRO;
  }

  let gender = whatsappMessagesByPhoneResponse.data.gender;

  switch (gender) {
    case 'male':
      return Gender.MASCULINO;
    case 'female':
      return Gender.FEMENINO;
    default:
      return Gender.OTRO;
  }
}

export interface KeyValuePair{
  name : string, 
  value : string
}
