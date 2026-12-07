import firebase from 'firebase/app';
import 'firebase/auth';
import 'firebase/database';

firebase.initializeApp({
  apiKey: 'AIzaSyBS0BG6UMr_sfYHr0-CjCcKxMKwcOcCJKw',
  authDomain: window.location.hostname === 'localhost' ? 'mismith-seasons.web.app' : window.location.hostname,
  databaseURL: 'https://mismith.firebaseio.com',
  projectId: 'firebase-mismith',
});
firebase.auth().tenantId = 'seasons-jye36';
const appRef = path => firebase.database().ref('seasons').child(path);

export default {
  ...firebase,

  // helpers
  ref: appRef,
  login() {
    return firebase.auth().signInWithRedirect(new firebase.auth.FacebookAuthProvider());
  },
  logout() {
    return firebase.auth().signOut()
      .then(() => window.location.pathname = '/'); // @HACK/@TODO: why needed?
  },

  requireAuth(nextState, replace, callback) {
    firebase.auth().onAuthStateChanged(me => {
      if (!me) {
        replace('/');
      }
      callback();
    });
  },

  sync(context, name, ...path) {
    const ref = appRef(path.join('/'));
    context.bindAsObject(ref, name);
    ref.once('value', () => context.setState({[name + 'Loaded']: true}));
  },
  unsync(context, ...names) {
    names.forEach(name => {
      if (context.firebaseRefs[name]) {
        context.unbind(name);
        context.setState({name: {}, [name + 'Loaded']: false});
      }
    });
  },

  key() {
    return firebase.database().ref('seasons').push().key;
  },

  toArray(obj) {
    return obj ? Object.keys(obj)
      .filter(key => key.match(/^[a-z0-9-_]+$/i))
      .map(key => {
        let item = obj[key];
        if (typeof item !== 'object') item = {$value: item};
        item.$id = key;
        return item;
      }) : [];
  },

  sortByKey(array, key, reverse) {
    array.sort((a, b) => (a[key] < b[key] ? -1 : 1) * (reverse ? -1 : 1));

    return array;
  },
};