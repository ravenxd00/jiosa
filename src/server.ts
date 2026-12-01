import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { prettyJSON } from 'hono/pretty-json'
import { SearchController } from './controllers/search'
import { SongController } from './controllers/song'
import { AlbumController } from './controllers/album'
import { ArtistController } from './controllers/artist'
import { PlaylistController } from './controllers/playlist'

const app = new Hono()

app.use('*', cors())
app.use('*', prettyJSON())

// Manually wire each controller's routes
const search = new SearchController()
app.route('/api/search', search.getRouter())

const song = new SongController()
app.route('/api/songs', song.getRouter())

const album = new AlbumController()
app.route('/api/albums', album.getRouter())

const artist = new ArtistController()
app.route('/api/artists', artist.getRouter())

const playlist = new PlaylistController()
app.route('/api/playlists', playlist.getRouter())

export default app
