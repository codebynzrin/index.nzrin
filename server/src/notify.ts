import { Notification } from './models'

/** Stores an in-app notification for one user. Failures never break the main action. */
export async function notify(userId: string, title: string, body: string) {
  try {
    await Notification.create({ user: userId, title, body })
  } catch (error) {
    console.error('[notify] bildiriş yazıla bilmədi:', error)
  }
}
