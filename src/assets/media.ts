import serviceHospedagemSuiteImg from './images/service_hospedagem_suite_1796394764620.jpg';
import tiaMaryDescansoAconchegoImg from './images/tia_mary_descanso_aconchego_1796676830363.jpg';

const publicAsset = (relativePath: string): string => {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${relativePath.replace(/^\/+/, '')}`;
};

export const MEDIA_ASSETS = {
  heroVideo: publicAsset('assets/aistudio/sem_dar_zoom_6f235101_16756021.mp4'),
  daycareVideo: publicAsset(
    'assets/aistudio/SaveClip.App_AQOmRq1kjhjZUfUhZy7Qv5A5yrm_lZzkMBdC5Fn-EKDbipD2eK61NRQ5AoGK8djH45rEVOlB6Ml96S-bMkyT1Ot4C99yUU-rb73STCU_8bffd830.mp4'
  ),
  photoSpitz: publicAsset(
    'assets/aistudio/SaveClip.App_825320656_17947631148303593_5737533321258107034_n_6d6706b5.jpg'
  ),
  photoDachshunds: publicAsset(
    'assets/aistudio/SaveClip.App_829072487_17947631139303593_1031539710408164545_n_18249785.jpg'
  ),
  photoYorkieToy: publicAsset(
    'assets/aistudio/SaveClip.App_825320460_17947631121303593_5435196570052625875_n_9fe28c84.jpg'
  ),
  photoBulldogCollie: publicAsset(
    'assets/aistudio/SaveClip.App_829686233_17947631166303593_3107751830925857241_n_df0dfde6.jpg'
  ),
  suiteAconchego: serviceHospedagemSuiteImg,
  descansoAconchego: tiaMaryDescansoAconchegoImg,
};
