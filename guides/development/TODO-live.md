# Live releases and external tests

## 143.08 · Verify Firebase sign-in after logout

- [ ] Sign in as a demo administrator, sign out, then sign in with Firebase.
- [ ] Sign out of a regular account, then sign in again with Firebase.

In both cases, reload the page and check that the new account's workspace
opens and the previous session stays closed.

## 148.05.7 · Contacts, blocking and leaving a chat

- [ ] Check contact deletion, block and leave across reload with a
  non-demo login. The isolated backend fixture uses demo sessions.
- [ ] **Invite members** From a linked chat, invite two eligible people.
  Check the same invitations in the event, sub-event or group and confirm
  that existing members and pending invitees are absent from the picker.
- [ ] **Block** After accepting an event invitation, check that the chat
  row names the actual inviter in the confirmation. A self-join or a
  missing inviter must not offer Block.

## 148.06.01 · Game participation and weekly random rooms

- [ ] Verify Public → Friends only → Public for both saved Game states
  with a non-demo login. Check both weekly choices and the dependent
  meeting limit after reloading the profile. With only Meet again selected,
  check the one-room explanation and that neither side sees new Home cards.
- [ ] Verify the weekly rules after the 1.6.1 upgrade on the VM. For
  Meet again, test a pair that has met once and a pair that has met twice.
  Either participant can exclude a third meeting without affecting other
  pairs or the separate weekly round.

## Google Play publication

### Play Console configuration

- [ ] Select only 18 and over for the whole app and enable [Restrict Minor Access](https://support.google.com/googleplay/android-developer/answer/9867159).
- [ ] Complete the [child safety declaration](https://support.google.com/googleplay/android-developer/answer/14747720) with the [public standards](https://myscoutee.com/terms) and designated contact. Confirm the operator’s removal and reporting procedure before attesting.
- [ ] Complete [App content](https://support.google.com/googleplay/android-developer/answer/9859455), including reviewer access, rating, ads, applicable permissions and [Data safety](https://support.google.com/googleplay/android-developer/answer/10787469).
- [ ] Confirm the [US export declaration](https://support.google.com/googleplay/android-developer/answer/113770) for the signed bundle and distribution countries.
- [ ] **141.04** Set up Play App Signing and register the Play signing certificate in Firebase. The owner signs the AAB locally and uploads it to Google Play. Select the tester group and track. Complete the [closed test](https://support.google.com/googleplay/android-developer/answer/14151465) if the account requires one.

### Sign the Android App Bundle locally

The [frontend release](https://github.com/fssrepository/myscoutee-frontend/releases/tag/v1.6.1)
contains unsigned files. Use the existing upload keystore and ignored
`frontend/mobile/android/keystore.properties`. Keep both private. The
[signing script](https://github.com/fssrepository/myscoutee-ci/blob/0044b87b9728c98203f2b2295d675c794d21df24/scripts/sign_android.py)
requires Python 3, JDK tools and Android SDK Build Tools 36.0.0. Use the
matching frontend tag and the sibling `myscoutee-ci` checkout. Run this from
the backend repository root.

```bash
(
  set -eu
  cd frontend
  export ANDROID_HOME="${ANDROID_HOME:-$HOME/Android/Sdk}"
  downloads=$(mktemp -d "$HOME/myscoutee-1.6.1.XXXXXX")
  release=https://github.com/fssrepository/myscoutee-frontend/releases/download/v1.6.1
  for file in frontend-packages.json frontend-1.6.1-android-unsigned.apk frontend-1.6.1-android-unsigned.aab; do
    curl -fsSL "$release/$file" -o "$downloads/$file"
  done
  python3 -B ../../myscoutee-ci/scripts/sign_android.py 1.6.1 "$downloads"
  printf 'Play upload file: %s\n' "$downloads/signed/frontend-1.6.1-android.aab"
)
```

The script verifies the tag, hashes, embedded web build and Android version,
then signs and verifies both packages. Upload the printed **signed AAB** in
Play Console. The signed APK is for direct installation. Always use a new
download directory so a previous signed output cannot be overwritten.

### Card registration — note for Google Play reviewers (v1.6.1)

> MyScoutee’s card feature is intended for sharing the costs of in-person
> events. Registering a card does not unlock digital content or app features.
> Version 1.6.1 supports test card registration only in demo sessions.
> Live card registration with Stripe and Barion is planned for a future release.
>
> The operator can select a payment provider and enter credentials for an
> existing merchant account. MyScoutee does not create merchant accounts.
> Outside demo sessions, selecting a provider may make **Cards** visible,
> but **Add card** remains disabled. In **Cash only** mode, **Payments**
> remains available and the **Cards** button is hidden.
>
> When the demo simulator is connected in Stripe or Barion mode, open
> **Activities → Payments → Cards → Add card**. Select **Generate test card**,
> then **Tokenize and save card**. Use only the generated test details.
> The simulator returns a token and masked card details. No real payment
> takes place in the demo.

## 146.02 · Test card registration with Stripe and Barion

Use an isolated deployment with a public HTTPS callback URL. Run the
provider checks outside demo mode with sandbox accounts and test cards.

- [ ] Deploy the matching Go server, frontend, Nginx, simulator and
  translations together. Check the existing Cards popup in demo mode
  with simulated verification holds enabled and disabled.
- [ ] **Stripe** — Configure the operator’s Stripe test key. Register a card
  through [Checkout](https://docs.stripe.com/payments/checkout/save-and-reuse),
  try cancellation and bank authentication, then pay for an event with
  the saved card.
- [ ] **Barion** — Obtain a [sandbox](https://docs.barion.com/Sandbox)
  shop, POS key and merchant account with EUR, token payments and delayed
  capture enabled. Set `PAYMENT_BARION_SANDBOX=true` on the test server.
  Check cancellation and the flow without a bank challenge. Verify that
  the popup discloses the EUR 1 hold before consent, the server immediately
  requests [release](https://docs.barion.com/Payment-CancelAuthorization-v2)
  after authorization and the hold creates no booking or revenue.
  Pay for an event with the saved token after the release.
- [ ] **Barion 3D Secure challenge** — [Barion test cards skip the challenge](https://docs.barion.com/Token_payment_3D_Secure).
  A separate sandbox check requires the cardholder's participation with
  their own card. The issuer decides whether to show the challenge.
  This check can trigger real authentication and ends in a failed payment.
- [ ] Before enabling live payments, confirm the merchant's EUR, token
  payment and delayed capture permissions. Verify the [live endpoints
  and shop credentials](https://docs.barion.com/Going_live) separately.
