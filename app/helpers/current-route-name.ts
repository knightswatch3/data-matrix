import { getOwner } from '@ember/application';

export default function currentRouteName() {
  const owner = getOwner(this);
  const router = owner.lookup('service:router');
  return router.currentRouteName;
}