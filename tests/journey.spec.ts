import { test, expect } from '@playwright/test'
import { faker } from '@faker-js/faker'

test.only('Journey E2E test - Business', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    const country = 'France';

    await page.goto(''); //removed the URL to reach the site. 

    //Create your Payset account - Account Registration Page
    await page.locator('#sign-up-gtmform-hqzln60518qwb4vquf').waitFor();
    await page.getByPlaceholder('First name').fill(faker.person.firstName());
    await page.getByPlaceholder('Last name').fill(faker.person.lastName());
    const email = faker.internet.email();
    console.log(email);
    await page.getByPlaceholder('Email address').fill(email);
    await page.getByRole('button', { name: 'Register' }).click();

    //Account - Sign in page


    //Email verification Page
    await page.locator('.rmq-27834d75  ').first().waitFor();
    await page.getByPlaceholder('123456').fill(faker.number.int({ min: 100000, max: 999999 }).toString());
    await page.getByRole('button', { name: 'Verify email' }).click();

    //Phone Verification page
    await page.locator('[alt="icon"]').click();
    await expect(page.locator('.rmq-190f133f .container-fluid')).toBeVisible();
    await page.locator('.css-19bb58m').pressSequentially('F');
    const count = await page.locator('.drop-down-menu [class*="option"]').count();
    console.log(count)
    for (let i = 0; i < count; i++) {
        const CustomerCountry = await page.locator('.drop-down-menu [class*="option"]').nth(i).textContent();
        if (CustomerCountry?.includes(country)) {
            await page.locator('.drop-down-menu [class*="option"]').nth(i).click();
            break;
        }
    }
    await page.getByPlaceholder('Mobile phone number').fill('74575' + faker.number.int({ min: 1000, max: 9999 }));
    await page.locator('.z-checkbox-label-active div').click();
    await page.getByRole('button', { name: 'Send verification code' }).click();

    //Phone verification otp page
    await page.getByPlaceholder('123456').fill(faker.number.int({ min: 100000, max: 999999 }).toString());
    await page.getByRole('button', { name: 'Verify phone' }).click();

    //Secure your account page - create a password
    const password = faker.number.int({ min: 100, max: 999 }) + 'Aa#' + 'yxz';
    console.log(password);
    await page.getByPlaceholder('Password').fill(password);
    await page.getByRole('button', { name: 'Create password' }).click();

    //Account type page

    await page.getByText('Do business or freelance work internationally in multiple currencies.').click();

    //Country of registration page
    await page.locator('.rmq-fe0945e0').click();
    await page.locator('.css-19bb58m').pressSequentially('F');
    const count1 = await page.locator('.drop-down-menu [class*="option"]').count();
    console.log(count1)
    for (let i = 0; i < count1; i++) {
        const CustomerCountry = await page.locator('.drop-down-menu [class*="option"]').nth(i).textContent();
        if (CustomerCountry?.includes(country)) {
            await page.locator('.drop-down-menu [class*="option"]').nth(i).click();
            break;
        }
    }
    await page.getByRole('button', { name: 'Continue' }).click();

    //Company details - Company information page
    await page.getByPlaceholder('Company name').fill(faker.person.firstName('male') + ' Company');
    await page.getByPlaceholder('dd/mm/yyyy').fill(faker.number.int({ min: 10, max: 28 }).toString() + '/' + faker.number.int({ min: 10, max: 12 }).toString() + '/' + faker.number.int({ min: 2000, max: 2024 }).toString());
    await page.locator('.rmq-fe0945e0').first().click();
    await page.locator('.css-19bb58m').pressSequentially('A');
    await page.locator('.drop-down-menu [class*="option"]').nth(faker.number.int({ min: 1, max: 10 })).click(); //Industry dropdown selection
    await page.getByPlaceholder('Registration number').fill(faker.string.alphanumeric(10).toString());
    await page.locator('.rmq-fe0945e0').last().click();
    await page.locator('.drop-down-menu [class*="option"]').nth(faker.number.int({ min: 0, max: 3 })).click();
    await page.locator('#journey-company-information-textarea-nameofreferrerinput').fill(faker.string.alpha(10));
    await page.getByRole('button', { name: 'Continue' }).click();

    //Company details - Presence page
    //Company google address details
    await page.getByText('Can’t find the address').click();
    await page.locator('#journey-company-presence-manual-address-inputtext-street').waitFor();
    await page.getByPlaceholder('Street address').fill(faker.string.alpha(5).toString());
    await page.getByPlaceholder('Building').fill("Building No " + faker.number.int({ min: 100, max: 999 }).toString());
    await page.getByPlaceholder('City').fill(faker.location.city().toString());
    await page.getByPlaceholder('ZIP code').fill(faker.number.int({ min: 100000, max: 999999 }).toString());
    await page.getByPlaceholder('Website URL').fill('www.' + faker.string.alpha(6).toString() + '.com');
    await page.getByPlaceholder('Please specify').fill(faker.string.alpha(8).toString());
    await page.getByRole('button', { name: 'Continue' }).click();

    //Company details - Taxes
    await page.getByText('Yes').click();

    //Company details - Business activity
    //Business model checkbox selection
    for (let i = 0; i < 3; i++) {
        await page.locator('[for*="checkbox"] div').nth(i).click();
    }
    await page.locator('#journey-business-activity-textarea-ufhwxq9ejx6i1vreu0').fill(faker.string.alpha(15));
    //Countries operating dropdown selection
    await page.locator('.rmq-fe0945e0').click();
    await page.locator('.css-19bb58m').pressSequentially('F');
    for (let i = 0; i < 3; i++) {
        await page.locator('.drop-down-menu [class*="option"]').nth(i).click();
        if (i < 2) {
            await page.locator('.rmq-fe0945e0').click();
        }
    }
    await page.getByRole('button', { name: 'Continue' }).click();

    //Back to onboarding progress page
    //Continuing for Financials page
    await page.getByRole('button', { name: 'Continue' }).click();

    //Financials - Monthly volume page
    for (let i = 0; i < 3; i++) {
        await page.locator('.rmq-fe0945e0').nth(i).click();
        await page.locator('.drop-down-menu [class*="option"]').nth(0).click();
    }
    await page.getByRole('button', { name: 'Continue' }).click();

    //Financials - Incoming transactions
    for (let i = 0; i < 3; i++) {
        await page.locator('.rmq-fe0945e0').nth(i).click();
        await page.locator('.drop-down-menu [class*="option"]').nth(0).click();
    }
    await page.locator('#journey-incoming-transactions-inputtext-transactioninput').fill(faker.number.int({ min: 10, max: 50 }).toString());
    await page.getByRole('button', { name: 'Continue' }).click();

    //Financials - Outgoing transactions
    for (let i = 0; i < 3; i++) {
        await page.locator('.rmq-fe0945e0').nth(i).click();
        await page.locator('.drop-down-menu [class*="option"]').nth(0).click();
    }
    await page.locator('#journey-outgoing-transactions-inputtext-transactioninput').fill(faker.number.int({ min: 10, max: 50 }).toString());
    await page.getByRole('button', { name: 'Continue' }).click();

    //Financials - C2B
    await page.locator('#journey-business-c2b-textarea-clientssourcing').fill(faker.string.alpha(10).toString());
    await page.getByPlaceholder('Please give examples').fill(faker.string.alpha(10).toString());
    await page.locator('#journey-business-c2b-inputtext-avgtransactionamount').fill(faker.number.int({ min: 1000, max: 5000 }).toString());
    await page.locator('#journey-business-c2b-inputtext-transactionsnumberexpected').fill(faker.number.int({ min: 10, max: 50 }).toString());
    await page.locator('.rmq-fe0945e0').click();
    await page.locator('.css-19bb58m').pressSequentially('F');
    for (let i = 0; i < 3; i++) {
        await page.locator('.drop-down-menu [class*="option"]').nth(i).click();
        if (i < 2) {
            await page.locator('.rmq-fe0945e0').click();
        }
    }
    await page.getByRole('button', { name: 'Continue' }).click();

    //Financials - Contact person
    await page.locator('.rmq-fe0945e0').click();
    await page.locator('.drop-down-menu [class*="option"]').nth(0).click();
    await page.getByRole('button', { name: 'Continue' }).click();

    //Back to onboarding progress page
    //Continuing for Key entities page
    await page.getByRole('button', { name: 'Continue' }).click();

        //Key entities section - Key entities page
    await page.getByText('Add individual').click();

    //Add individual page
    await page.getByText('Can’t find the address').click();
    await page.getByPlaceholder('First name').fill(faker.person.firstName());
    await page.getByPlaceholder('Last name').fill(faker.person.lastName());
    await page.getByPlaceholder('dd/mm/yyyy').fill(faker.number.int({ min: 10, max: 28 }).toString() + '/' + faker.number.int({ min: 10, max: 12 }).toString() + '/' + faker.number.int({ min: 2000, max: 2024 }).toString());
    await page.locator('.rmq-fe0945e0').first().click();
    await page.locator('.css-19bb58m').pressSequentially('F');
    const count3 = await page.locator('.drop-down-menu [class*="option"]').count();
    console.log(count3)
    for (let i = 0; i < count3; i++) {
        const CustomerCountry = await page.locator('.drop-down-menu [class*="option"]').nth(i).textContent();
        if (CustomerCountry?.includes(country)) {
            await page.locator('.drop-down-menu [class*="option"]').nth(i).click();
            break;
        }
    }
    await page.locator('#journey-add-individual-entity-inputtext-street').fill(faker.string.alpha(5).toString());
    await page.getByPlaceholder('Building').fill("Building No " + faker.number.int({ min: 100, max: 999 }).toString());
    await page.getByPlaceholder('City').fill(faker.location.city().toString());
    await page.getByPlaceholder('ZIP code').fill(faker.number.int({ min: 100000, max: 999999 }).toString());
    await page.locator('.rmq-fe0945e0').nth(1).click();
    await page.locator('.css-19bb58m').pressSequentially('F');
    const count4 = await page.locator('.drop-down-menu [class*="option"]').count();
    console.log(count4)
    for (let i = 0; i < count4; i++) {
        const CustomerCountry = await page.locator('.drop-down-menu [class*="option"]').nth(i).textContent();
        if (CustomerCountry?.includes(country)) {
            await page.locator('.drop-down-menu [class*="option"]').nth(i).click();
            break;
        }
    }
    await page.getByPlaceholder('Email address').fill(faker.internet.email());
    await page.locator('[alt="icon"]').nth(2).click();
    await page.locator('.css-19bb58m').pressSequentially('F');
    const count5 = await page.locator('.drop-down-menu [class*="option"]').count();
    console.log(count)
    for (let i = 0; i < count5; i++) {
        const CustomerCountry = await page.locator('.drop-down-menu [class*="option"]').nth(i).textContent();
        if (CustomerCountry?.includes(country)) {
            await page.locator('.drop-down-menu [class*="option"]').nth(i).click();
            break;
        }
    }
    await page.getByPlaceholder('Mobile phone number').fill('74575' + faker.number.int({ min: 1000, max: 9999 }));
    await page.locator('.rmq-fe0945e0').last().click();
    await page.locator('.drop-down-menu [class*="option"]').nth(1).click();
    await page.locator('#journey-add-individual-entity-inputtext-7fu3c5vsqtfn7aq1ja').fill(faker.number.int({min:50, max:60}).toString());
    await page.getByRole('button',{name: 'Save individual'}).click();

    //Key entities - Add legal entity click()
    await page.getByText('Add legal entity').click();
    
    //Add legal entity page
    await page.getByText('Can’t find the address').click();
    await page.getByPlaceholder('Registered company name').fill(faker.person.firstName('female').toString() + " Company");
    await page.getByPlaceholder('Company registration number').fill(faker.string.alphanumeric(10));
    await page.getByPlaceholder('dd/mm/yyyy').fill(faker.number.int({ min: 10, max: 28 }).toString() + '/' + faker.number.int({ min: 10, max: 12 }).toString() + '/' + faker.number.int({ min: 2000, max: 2024 }).toString());
    await page.locator('#journey-add-legal-entity-inputtext-street').fill(faker.string.alpha(5).toString());
    await page.getByPlaceholder('Building').fill("Building No " + faker.number.int({ min: 100, max: 999 }).toString());
    await page.getByPlaceholder('City').fill(faker.location.city().toString());
    await page.getByPlaceholder('ZIP code').fill(faker.number.int({ min: 100000, max: 999999 }).toString());
    await page.locator('.rmq-fe0945e0').last().click();
    await page.locator('.css-19bb58m').pressSequentially('F');
    const count7 = await page.locator('.drop-down-menu [class*="option"]').count();
    console.log(count7)
    for (let i = 0; i < count7; i++) {
        const CustomerCountry = await page.locator('.drop-down-menu [class*="option"]').nth(i).textContent();
        if (CustomerCountry?.includes(country)) {
            await page.locator('.drop-down-menu [class*="option"]').nth(i).click();
            break;
        }
    }
    await page.locator('#journey-add-legal-entity-inputtext-mzlukv8pfnx777dgk2').fill(faker.number.int({min:11, max:20}).toString());
    await page.getByRole('button',{name: 'Save legal entity'}).click();
    await page.getByRole('button', { name: 'Continue' }).click();
    await page.getByRole('button', {name: 'Ok, got it'}).click();

    //Onboarding progress - continuing to Upload Documents page
    await page.getByRole('button', { name: 'Continue' }).click();

    //Supporting documents - Company
    await page.locator(' #journey-selectentity-addedtransaction-8bsiq3bpxdlzmtbmwx div[tabindex="0"]').nth(0).click();
    await page.locator('input[id*="fileupload-certificateofincorporation"]').setInputFiles('D:/Journey_client_app/utils/SamplePDF.pdf');
    await page.locator('path[fill-rule="evenodd"]').waitFor();
    await page.locator('input[id*="fileupload-boardofdirectorsresolution"]').setInputFiles('D:/Journey_client_app/utils/SamplePDF.pdf');
    await page.locator('path[fill-rule="evenodd"]').nth(1).waitFor();
    await page.locator('input[id*="fileupload-financialstatement"]').setInputFiles('D:/Journey_client_app/utils/SamplePDF.pdf');
    await page.locator('path[fill-rule="evenodd"]').nth(2).waitFor();
    await page.locator('input[id*="fileupload-businessbankstatement"]').setInputFiles('D:/Journey_client_app/utils/SamplePDF.pdf');
    await page.locator('path[fill-rule="evenodd"]').nth(3).waitFor();
    await page.getByRole('button', {name: 'Save'}).click();

    //Supporting documents - Individual entity
    await page.locator(' #journey-selectentity-addedtransaction-8bsiq3bpxdlzmtbmwx div[tabindex="0"]').nth(1).click();
    await page.locator('input[id*="fileupload-identitycard"]').setInputFiles('D:/Journey_client_app/utils/SamplePDF.pdf');
    await page.locator('path[fill-rule="evenodd"]').waitFor();
    await page.locator('input[id*="fileupload-financialstatement"]').setInputFiles('D:/Journey_client_app/utils/SamplePDF.pdf');
    await page.locator('path[fill-rule="evenodd"]').nth(1).waitFor();
    await page.getByRole('button', {name: 'Save'}).click();

    //Supporting documents - Legal entity
    await page.locator(' #journey-selectentity-addedtransaction-8bsiq3bpxdlzmtbmwx div[tabindex="0"]').nth(2).click();
    await page.locator('input[id*="certificateofincorporation"]').setInputFiles('D:/Journey_client_app/utils/SamplePDF.pdf');
    await page.locator('path[fill-rule="evenodd"]').waitFor();
    await page.getByRole('button', {name: 'Save'}).click();

    await page.locator('#journey-selectentity-button-submitbutton').click();

    //Onboarding progress - continuing to Pricing and Agreement page
    await page.getByRole('button', { name: 'Continue' }).click();

    //Agreement page
    await page.getByRole('checkbox').check();
    await page.getByRole('button', {name: 'Agree & Complete'}).click();

    await expect(page.locator('[data-key="We’re reviewing your information"]')).toContainText('We’re reviewing your information');
    await page.reload();
    











    await page.pause();
})

test('Sign-in through payset', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    const country = 'France';
    await page.goto(''); //removed the URL to reach the site.
    await page.getByPlaceholder('Email').fill('Maximillian_Pfannerstill4@hotmail.com');
    await page.getByPlaceholder('Password').fill('340Aa#yxz');
    await page.getByRole('button', { name: 'Log in' }).click();

    //Onboarding progress
    await page.getByRole('button', { name: 'Continue' }).click();

    //Company details - Company information page
    // await page.getByPlaceholder('Company name').fill(faker.person.firstName('male') + ' Company');
    // await page.getByPlaceholder('dd/mm/yyyy').fill(faker.number.int({min:10, max:28}).toString() + '/' + faker.number.int({min:10, max:12}).toString() + '/' + faker.number.int({min:2000, max:2024}).toString());
    // await page.locator('.rmq-fe0945e0').first().click();
    // await page.locator('.css-19bb58m').pressSequentially('A');
    // await page.locator('.drop-down-menu [class*="option"]').nth(faker.number.int({min:1, max:10})).click(); //Industry dropdown selection
    // await page.getByPlaceholder('Registration number').fill(faker.string.alphanumeric(10).toString());
    // await page.locator('.rmq-fe0945e0').last().click();
    // await page.locator('.drop-down-menu [class*="option"]').nth(faker.number.int({min:0, max:3})).click();
    // await page.locator('#journey-company-information-textarea-nameofreferrerinput').fill(faker.string.alpha(10));
    // await page.getByRole('button',{name: 'Continue'}).click();

    //Company details - Presence page
    //Company google address details
    // await page.getByText('Can’t find the address').click();
    // await page.getByPlaceholder('Street address').fill(faker.string.alpha(5).toString());
    // await page.getByPlaceholder('Building').fill("Building No "+ faker.number.int({min:100, max:999}).toString());
    // await page.getByPlaceholder('City').fill(faker.location.city().toString());
    // await page.getByPlaceholder('ZIP code').fill(faker.number.int({ min: 100000, max: 999999}).toString());
    // await page.getByPlaceholder('Website URL').fill('www.'+ faker.string.alpha(6).toString() + '.com');
    // await page.getByPlaceholder('Please specify').fill(faker.string.alpha(8).toString());
    // await page.getByRole('button',{name: 'Continue'}).click();

    //Company details - Taxes
    // await page.getByText('Yes').click();

    //Company details - Business activity
    //Business model checkbox selection
    // for (let i = 0; i < 3; i++) {
    //     await page.locator('[for*="checkbox"] div').nth(i).click();
    // }
    // await page.locator('#journey-business-activity-textarea-ufhwxq9ejx6i1vreu0').fill(faker.string.alpha(15));
    // //Countries operating dropdown selection
    // await page.locator('.rmq-fe0945e0').click();
    // await page.locator('.css-19bb58m').pressSequentially('F');
    // for (let i = 0; i < 3; i++) {
    //     await page.locator('.drop-down-menu [class*="option"]').nth(i).click();
    //     if (i < 2) {
    //     await page.locator('.rmq-fe0945e0').click();
    // }        
    // }
    // await page.getByRole('button',{name: 'Continue'}).click();

    //Back to onboarding progress page
    //Continuing for Financials page
    //await page.getByRole('button',{name: 'Continue'}).click();

    //Financials - Monthly volume page
    // for (let i = 0; i < 3; i++) {
    //     await page.locator('.rmq-fe0945e0').nth(i).click();
    //     await page.locator('.drop-down-menu [class*="option"]').nth(0).click();
    // }
    // await page.getByRole('button', { name: 'Continue' }).click();

    //Financials - Incoming transactions
    // for (let i = 0; i < 3; i++) {
    //     await page.locator('.rmq-fe0945e0').nth(i).click();
    //     await page.locator('.drop-down-menu [class*="option"]').nth(0).click();
    // }
    // await page.locator('#journey-incoming-transactions-inputtext-transactioninput').fill(faker.number.int({ min: 10, max: 50 }).toString());
    // await page.getByRole('button', { name: 'Continue' }).click();

    //Financials - Outgoing transactions
    // for (let i = 0; i < 3; i++) {
    //     await page.locator('.rmq-fe0945e0').nth(i).click();
    //     await page.locator('.drop-down-menu [class*="option"]').nth(0).click();
    // }
    // await page.locator('#journey-outgoing-transactions-inputtext-transactioninput').fill(faker.number.int({ min: 10, max: 50 }).toString());
    // await page.getByRole('button', { name: 'Continue' }).click();

    //Financials - C2B
    // await page.locator('#journey-business-c2b-textarea-clientssourcing').fill(faker.string.alpha(10).toString());
    // await page.getByPlaceholder('Please give examples').fill(faker.string.alpha(10).toString());
    // await page.locator('#journey-business-c2b-inputtext-avgtransactionamount').fill(faker.number.int({ min: 1000, max: 5000 }).toString());
    // await page.locator('#journey-business-c2b-inputtext-transactionsnumberexpected').fill(faker.number.int({ min: 10, max: 50 }).toString());
    // await page.locator('.rmq-fe0945e0').click();
    // await page.locator('.css-19bb58m').pressSequentially('F');
    // for (let i = 0; i < 3; i++) {
    //     await page.locator('.drop-down-menu [class*="option"]').nth(i).click();
    //     if (i < 2) {
    //         await page.locator('.rmq-fe0945e0').click();
    //     }
    // }
    // await page.getByRole('button', { name: 'Continue' }).click();

    //Financials - Contact person
    // await page.locator('.rmq-fe0945e0').click();
    // await page.locator('.drop-down-menu [class*="option"]').nth(0).click();
    // await page.getByRole('button', { name: 'Continue' }).click();

    //Back to onboarding progress page
    //Continuing for Key entities page
    // await page.getByRole('button',{name: 'Continue'}).click();

    //Key entities section - Key entities page
    // await page.getByText('Add individual').click();

    // //Add individual page
    // await page.getByText('Can’t find the address').click();
    // await page.getByPlaceholder('First name').fill(faker.person.firstName());
    // await page.getByPlaceholder('Last name').fill(faker.person.lastName());
    // await page.getByPlaceholder('dd/mm/yyyy').fill(faker.number.int({ min: 10, max: 28 }).toString() + '/' + faker.number.int({ min: 10, max: 12 }).toString() + '/' + faker.number.int({ min: 2000, max: 2024 }).toString());
    // await page.locator('.rmq-fe0945e0').first().click();
    // await page.locator('.css-19bb58m').pressSequentially('F');
    // const count3 = await page.locator('.drop-down-menu [class*="option"]').count();
    // console.log(count3)
    // for (let i = 0; i < count3; i++) {
    //     const CustomerCountry = await page.locator('.drop-down-menu [class*="option"]').nth(i).textContent();
    //     if (CustomerCountry?.includes(country)) {
    //         await page.locator('.drop-down-menu [class*="option"]').nth(i).click();
    //         break;
    //     }
    // }
    // await page.locator('#journey-add-individual-entity-inputtext-street').fill(faker.string.alpha(5).toString());
    // await page.getByPlaceholder('Building').fill("Building No " + faker.number.int({ min: 100, max: 999 }).toString());
    // await page.getByPlaceholder('City').fill(faker.location.city().toString());
    // await page.getByPlaceholder('ZIP code').fill(faker.number.int({ min: 100000, max: 999999 }).toString());
    // await page.locator('.rmq-fe0945e0').nth(1).click();
    // await page.locator('.css-19bb58m').pressSequentially('F');
    // const count4 = await page.locator('.drop-down-menu [class*="option"]').count();
    // console.log(count4)
    // for (let i = 0; i < count4; i++) {
    //     const CustomerCountry = await page.locator('.drop-down-menu [class*="option"]').nth(i).textContent();
    //     if (CustomerCountry?.includes(country)) {
    //         await page.locator('.drop-down-menu [class*="option"]').nth(i).click();
    //         break;
    //     }
    // }
    // await page.getByPlaceholder('Email address').fill(faker.internet.email());
    // await page.locator('[alt="icon"]').nth(2).click();
    // await page.locator('.css-19bb58m').pressSequentially('F');
    // const count = await page.locator('.drop-down-menu [class*="option"]').count();
    // console.log(count)
    // for (let i = 0; i < count; i++) {
    //     const CustomerCountry = await page.locator('.drop-down-menu [class*="option"]').nth(i).textContent();
    //     if (CustomerCountry?.includes(country)) {
    //         await page.locator('.drop-down-menu [class*="option"]').nth(i).click();
    //         break;
    //     }
    // }
    // await page.getByPlaceholder('Mobile phone number').fill('74575' + faker.number.int({ min: 1000, max: 9999 }));
    // await page.locator('.rmq-fe0945e0').last().click();
    // await page.locator('.drop-down-menu [class*="option"]').nth(1).click();
    // await page.locator('#journey-add-individual-entity-inputtext-7fu3c5vsqtfn7aq1ja').fill(faker.number.int({min:50, max:60}).toString());
    // await page.getByRole('button',{name: 'Save individual'}).click();

    // //Key entities - Add legal entity click()
    // await page.getByText('Add legal entity').click();
    
    // //Add legal entity page
    // await page.getByText('Can’t find the address').click();
    // await page.getByPlaceholder('Registered company name').fill(faker.person.firstName('female').toString() + "Company");
    // await page.getByPlaceholder('Company registration number').fill(faker.string.alphanumeric(10));
    // await page.getByPlaceholder('dd/mm/yyyy').fill(faker.number.int({ min: 10, max: 28 }).toString() + '/' + faker.number.int({ min: 10, max: 12 }).toString() + '/' + faker.number.int({ min: 2000, max: 2024 }).toString());
    // await page.locator('#journey-add-legal-entity-inputtext-street').fill(faker.string.alpha(5).toString());
    // await page.getByPlaceholder('Building').fill("Building No " + faker.number.int({ min: 100, max: 999 }).toString());
    // await page.getByPlaceholder('City').fill(faker.location.city().toString());
    // await page.getByPlaceholder('ZIP code').fill(faker.number.int({ min: 100000, max: 999999 }).toString());
    // await page.locator('.rmq-fe0945e0').last().click();
    // await page.locator('.css-19bb58m').pressSequentially('F');
    // const count5 = await page.locator('.drop-down-menu [class*="option"]').count();
    // console.log(count5)
    // for (let i = 0; i < count5; i++) {
    //     const CustomerCountry = await page.locator('.drop-down-menu [class*="option"]').nth(i).textContent();
    //     if (CustomerCountry?.includes(country)) {
    //         await page.locator('.drop-down-menu [class*="option"]').nth(i).click();
    //         break;
    //     }
    // }
    // await page.locator('#journey-add-legal-entity-inputtext-mzlukv8pfnx777dgk2').fill(faker.number.int({min:11, max:20}).toString());
    // await page.getByRole('button',{name: 'Save legal entity'}).click();
    // await page.getByRole('button', { name: 'Continue' }).click();
    // await page.getByRole('button', {name: 'Ok, got it'}).click();

    // //Onboarding progress - continuing to Upload Documents page
    // await page.getByRole('button', { name: 'Continue' }).click();

    //Supporting documents - Company
    // await page.locator(' #journey-selectentity-addedtransaction-8bsiq3bpxdlzmtbmwx div[tabindex="0"]').nth(0).click();
    // await page.locator('input[id*="fileupload-certificateofincorporation"]').setInputFiles('D:/Journey_client_app/utils/SamplePDF.pdf');
    // await page.locator('path[fill-rule="evenodd"]').waitFor();
    // await page.locator('input[id*="fileupload-boardofdirectorsresolution"]').setInputFiles('D:/Journey_client_app/utils/SamplePDF.pdf');
    // await page.locator('path[fill-rule="evenodd"]').nth(1).waitFor();
    // await page.locator('input[id*="fileupload-financialstatement"]').setInputFiles('D:/Journey_client_app/utils/SamplePDF.pdf');
    // await page.locator('path[fill-rule="evenodd"]').nth(2).waitFor();
    // await page.locator('input[id*="fileupload-businessbankstatement"]').setInputFiles('D:/Journey_client_app/utils/SamplePDF.pdf');
    // await page.locator('path[fill-rule="evenodd"]').nth(3).waitFor();
    // await page.getByRole('button', {name: 'Save'}).click();

    //Supporting documents - Individual entity
    // await page.locator(' #journey-selectentity-addedtransaction-8bsiq3bpxdlzmtbmwx div[tabindex="0"]').nth(1).click();
    // await page.locator('input[id*="fileupload-identitycard"]').setInputFiles('D:/Journey_client_app/utils/SamplePDF.pdf');
    // await page.locator('path[fill-rule="evenodd"]').waitFor();
    // await page.locator('input[id*="fileupload-financialstatement"]').setInputFiles('D:/Journey_client_app/utils/SamplePDF.pdf');
    // await page.locator('path[fill-rule="evenodd"]').nth(1).waitFor();
    // await page.getByRole('button', {name: 'Save'}).click();

    //Supporting documents - Legal entity
    // await page.locator(' #journey-selectentity-addedtransaction-8bsiq3bpxdlzmtbmwx div[tabindex="0"]').nth(2).click();
    // await page.locator('input[id*="certificateofincorporation"]').setInputFiles('D:/Journey_client_app/utils/SamplePDF.pdf');
    // await page.locator('path[fill-rule="evenodd"]').waitFor();
    // await page.getByRole('button', {name: 'Save'}).click();

    //await page.locator('#journey-selectentity-button-submitbutton').click();

    //Onboarding progress - continuing to Pricing and Agreement page
    //await page.getByRole('button', { name: 'Continue' }).click();

    //Agreement page
    await page.getByRole('checkbox').check();
    await page.getByRole('button', {name: 'Agree & Complete'}).click();

    await expect(page.locator('[data-key="We’re reviewing your information"]')).toContainText('We’re reviewing your information');
    await page.reload();




    await page.pause();


})