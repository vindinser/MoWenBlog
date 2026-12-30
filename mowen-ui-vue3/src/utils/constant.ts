export default {
  host: location.hostname + (location.port ? ':' + location.port : ''),

  // AES key, 16 chars
  cryptojs_key: 'sarasarasarasara',

  before_color_list: ['black', 'rgb(131, 123, 199)', '#ee7752', '#e73c7e', '#23a6d5', '#23d5ab'],
};
