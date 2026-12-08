export interface IRoute {
  id: string
  from: string
  to: string
  trains: string
  duration: string
  priceFrom: number
  tag?: string
}

export interface ITrain {
  no: string
  name: string
  depart: string
  arrive: string
  duration: string
  className: string
  fare: number
  status: "on-time" | "delayed" | "waiting-list"
  delayText?: string
}

export interface IFeature {
  title: string
  description: string
  icon: "ticket" | "clock" | "shield"
}

export interface IStat {
  value: string
  label: string
}

export interface IStep {
  title: string
  description: string
}

export interface ILink {
  label: string
  href: string
}

export interface IFooterColumn {
  title: string
  links: ILink[]
}

export interface ISocialLink {
  label: string
  href: string
  icon: "facebook" | "twitter" | "instagram" | "youtube"
}

export interface IContactInfo {
  phone: string
  email: string
  address: string
}

export interface ISearchQuery {
  from: string
  to: string
  date: string
  className: string
}
