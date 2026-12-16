import { AnnouncerProvider, contextValue } from "./LiveAnnouncer.context";

export interface LiveAnnouncerProps {
  /** Content of the component. */
  children: React.ReactNode;
}

export function LiveAnnouncer(props: LiveAnnouncerProps) {
  const { children } = props;

  return <AnnouncerProvider value={contextValue}>{children}</AnnouncerProvider>;
}
