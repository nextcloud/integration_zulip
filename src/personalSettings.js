/**
 * Nextcloud - Zulip
 *
 *
 * This file is licensed under the Affero General Public License version 3 or
 * later. See the COPYING file.
 *
 * @author Julien Veyssier <julien-nc@posteo.net>
 * @author Anupam Kumar <kyteinsky@gmail.com>
 * @author Edward Ly <contact@edward.ly>
 * @copyright Julien Veyssier 2022
 * @copyright Anupam Kumar 2023
 * @copyright Edward Ly 2024
 */

import { createApp } from 'vue'
import PersonalSettings from './components/PersonalSettings.vue'

import '@nextcloud/dialogs/style.css'

const app = createApp(PersonalSettings)
app.mixin({ methods: { t, n } })
app.mount('#zulip_prefs')
