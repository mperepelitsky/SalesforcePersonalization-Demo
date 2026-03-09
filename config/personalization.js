/**
 * Einstein Personalization Configuration
 *
 * Centralizes dataspace name, personalization point IDs, and other
 * EP-specific identifiers used by both the sitemap and any org scripts.
 *
 * Personalization Point IDs are assigned in Data Cloud after you create
 * Personalization Points under Einstein Personalization > Personalization Points.
 * Copy the IDs here once configured.
 */

module.exports = {
  /** Data Cloud dataspace — must match the value in sitemap.js init() */
  dataspace: 'default',

  /**
   * Personalization Point IDs
   * Found in: Data Cloud > Einstein Personalization > Personalization Points > [point] > Details
   *
   * TODO: Replace placeholder strings with real IDs after Data Cloud setup.
   */
  personalizationPoints: {
    // Home page
    home_hero_banner:        'TODO_PP_HOME_HERO_BANNER',
    home_recommendations_1:  'TODO_PP_HOME_RECS_1',
    home_recommendations_2:  'TODO_PP_HOME_RECS_2',

    // Product List Page (PLP)
    plp_recs_header:         'TODO_PP_PLP_RECS_HEADER',
    plp_recs_featured:       'TODO_PP_PLP_RECS_FEATURED',

    // Product Detail Page (PDP)
    pdp_recs_you_may_like:       'TODO_PP_PDP_YOU_MAY_LIKE',
    pdp_recs_frequently_bought:  'TODO_PP_PDP_FREQ_BOUGHT',

    // Cart
    cart_recs_upsell:        'TODO_PP_CART_UPSELL',

    // Checkout
    checkout_recs_last_chance: 'TODO_PP_CHECKOUT_LAST_CHANCE',

    // Search
    search_recs:             'TODO_PP_SEARCH_RECS',
  },
};
