import { Action, Intro } from '../components/ui';

export default function NotFound() {
  return <><Intro label="Page unavailable" title="This page moved out of orbit.">Explore the Galaxy S27 concept from the home page or find a specific feature in the directory.</Intro><div className="shell action-row related"><Action to="home" primary>Back to home</Action><Action to="directory"/></div></>;
}
