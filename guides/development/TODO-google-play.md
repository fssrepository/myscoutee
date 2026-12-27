# Google Play TODO

## Play Console configuration

- [ ] Select only 18 and over for the whole app and enable [Restrict Minor Access](https://support.google.com/googleplay/android-developer/answer/9867159).
- [ ] Complete the [child safety declaration](https://support.google.com/googleplay/android-developer/answer/14747720) with the [public standards](https://myscoutee.com/terms) and designated contact. Confirm the operator’s removal and reporting procedure before attesting.
- [ ] Complete [App content](https://support.google.com/googleplay/android-developer/answer/9859455), including reviewer access, rating, ads, applicable permissions and [Data safety](https://support.google.com/googleplay/android-developer/answer/10787469).
- [ ] Confirm the [US export declaration](https://support.google.com/googleplay/android-developer/answer/113770) for the signed bundle and distribution countries.
- [ ] Set up Play App Signing, register the Play signing certificate in Firebase and upload the signed AAB. Select the tester group and track. Complete the [closed test](https://support.google.com/googleplay/android-developer/answer/14151465) if the account requires one.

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

## Application development

Develop and test these features in Go and Angular, including any affected
shared code. Record [server language gaps](reference/server-language-gaps.md)
for reference in case we switch backends.

### Profiles and contacts

- [ ] **Age check** — On both `POST /auth/me/profile` and `POST /auth/me/profile-ext`, calculate age from `birthday` and ignore the submitted `age`. Reject invalid dates and users under 18 even when the request bypasses the form.
- [ ] **Contact blocking** — Let users block and unblock each other. Enforce blocks on direct messages, calls and new contact requests, including in open sessions.
- [ ] **Report a contact message** — Let recipients use **Report** on a message in a contact chat without a shared event. Open the existing form and verify chat access, the message and its sender on the server. Keep the existing event chat checks.
- [ ] **Report a profile** — Offer **Report** on the profile opened from a swipe card, even when the users have no event in common. Verify on the server that the reporter could see that profile.
- [ ] **Leave chat** — Put **Leave chat** in the main chat window so members can leave a contact conversation without opening the member list. Keep this action separate from blocking a person or leaving an event.
- [ ] **Delete a contact** — Disable the associated one-to-one channel, including in open sessions. The previous chat approval must no longer reopen it.

### Live card registration for event payments

- [ ] **Stripe** — Connect **Add card** to the [Setup Intents API](https://docs.stripe.com/payments/setup-intents) so a member can save a card without an initial charge. Store the Stripe customer and payment method IDs together and pass both when [charging the saved card](https://docs.stripe.com/api/payment_intents/create).
- [ ] **Barion** — Confirm [token payment approval](https://docs.barion.com/Going_live) for the merchant. Register the card through [Payment/Start](https://docs.barion.com/One-click_payments%3A_saving_your_customer%27s_card) with the member’s consent. Use `RecurrenceId` for one-click payments and correct the simulator’s current use of `TraceId` as the card token.
- [ ] **Verify both providers** — Test registration, 3D Secure authentication, cancellation and an event payment with the saved card in each provider’s test environment. Keep demo sessions on the simulator.

## Deferred decisions

Leave group chats and event matching unchanged for now. Revisit how a block
should affect an existing group chat and whether priority lists should exclude
a pair from the same event suggestion when either person has blocked the other.

## Card registration — note for Google Play reviewers (v1.6.1)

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
