const { test, expect } = require('@playwright/test');

test.describe('IT3040 – Assignment 1 | Thanglish → Tamil', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://tamil.changathi.com/');
  });

  // POSITIVE CASE: Testing actual conversion
  test('Pos_Fun_001', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    
    // Using pressSequentially simulates real typing to trigger the transliteration logic
    await input.pressSequentially('vanakkam ' ); 
    
    // On this specific site, the converted text stays inside the textarea 
    // or a preview div. Assuming it converts within the textarea:
    await expect(input).toHaveValue(/வணக்கம்/);
  });

  test('Pos_Fun_002', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    
    // Using pressSequentially simulates real typing to trigger the transliteration logic
    await input.pressSequentially('neenga epadi irukurenga ' ); 
    
    // On this specific site, the converted text stays inside the textarea 
    // or a preview div. Assuming it converts within the textarea:
    await expect(input).toHaveValue(/நீங்க எப்படி இருக்குறீங்க/);
  });

  test('Pos_Fun_003', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    
    // Using pressSequentially simulates real typing to trigger the transliteration logic
    await input.pressSequentially('naan veetukku poren '); 
    
    // On this specific site, the converted text stays inside the textarea 
    // or a preview div. Assuming it converts within the textarea:
    await expect(input).toHaveValue(/நான் வீட்டுக்கு போறேன்/);
  });

  test('Pos_Fun_004', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    
    // Using pressSequentially simulates real typing to trigger the transliteration logic
    await input.pressSequentially('enna panra '); 
    
    // On this specific site, the converted text stays inside the textarea 
    // or a preview div. Assuming it converts within the textarea:
    await expect(input).toHaveValue(/என்ன பண்ற/);
  });


  test('Pos_Fun_005', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    
    // Using pressSequentially simulates real typing to trigger the transliteration logic
    await input.pressSequentially('naan office poganum, aana mazhai romba adhigama irukku '); 
    
    // On this specific site, the converted text stays inside the textarea 
    // or a preview div. Assuming it converts within the textarea:
    await expect(input).toHaveValue(/நான் ஆபீஸ் போகணும், ஆனா மழை ரொம்ப அதிகமா இருக்கு/);
  });  

  test('Pos_Fun_006', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    
    // Using pressSequentially simulates real typing to trigger the transliteration logic
    await input.pressSequentially('nee naalai meeting-ku varuvaaya illa online-la join pannuvaaya ' ); 
    
    // On this specific site, the converted text stays inside the textarea 
    // or a preview div. Assuming it converts within the textarea:
    await expect(input).toHaveValue(/நீ நாளை மீட்டிங்-கு வருவாயா இல்ல ஒன்லைன்-ல ஜோஇன் பண்ணுவாயா/);
  });  

  test('Pos_Fun_007', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    
    // Using pressSequentially simulates real typing to trigger the transliteration logic
    await input.pressSequentially('avan school-ku late-aa ponaan ' ); 
    
    // On this specific site, the converted text stays inside the textarea 
    // or a preview div. Assuming it converts within the textarea:
    await expect(input).toHaveValue(/அவன் ஸ்கூல்-கு லேட்டா-ஆ போனான்/);
  });    

  
  test('Pos_Fun_008', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    
    // Using pressSequentially simulates real typing to trigger the transliteration logic
    await input.pressSequentially('ungaludaya phone number thaango ' ); 
    
    // On this specific site, the converted text stays inside the textarea 
    // or a preview div. Assuming it converts within the textarea:
    await expect(input).toHaveValue(/உங்களுடைய போன் நம்பர் தாங்கோ/);
  });

  test('Pos_Fun_009', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    
    // Using pressSequentially simulates real typing to trigger the transliteration logic
    await input.pressSequentially('naan poren ' ); 
    
    // On this specific site, the converted text stays inside the textarea 
    // or a preview div. Assuming it converts within the textarea:
    await expect(input).toHaveValue(/நான் போறேன்/);
  });

  test('Pos_Fun_010', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    
    // Using pressSequentially simulates real typing to trigger the transliteration logic
    await input.pressSequentially('naan pona vaaram schoolku poonaan ' ); 
    
    // On this specific site, the converted text stays inside the textarea 
    // or a preview div. Assuming it converts within the textarea:
    await expect(input).toHaveValue(/நான் போன வாரம் ஸ்கூலுக்கு போனான்/);
  });

  test('Pos_Fun_011', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    
    // Using pressSequentially simulates real typing to trigger the transliteration logic
    await input.pressSequentially('naan ipa yalpanathila nikiren  ' ); 
    
    // On this specific site, the converted text stays inside the textarea 
    // or a preview div. Assuming it converts within the textarea:
    await expect(input).toHaveValue(/நான் இப்ப யாழ்ப்பாணத்திலே நிக்கிறேன்/);
  });

  test('Pos_Fun_012', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    
    // Using pressSequentially simulates real typing to trigger the transliteration logic
    await input.pressSequentially('naan naalai varuven ' ); 
    
    // On this specific site, the converted text stays inside the textarea 
    // or a preview div. Assuming it converts within the textarea:
    await expect(input).toHaveValue(/நான் நாளை வருவேன்/);
  });

  test('Pos_Fun_013', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    
    // Using pressSequentially simulates real typing to trigger the transliteration logic
    await input.pressSequentially(' enga ellaarum cinema-ku ponom ' ); 
    
    // On this specific site, the converted text stays inside the textarea 
    // or a preview div. Assuming it converts within the textarea:
    await expect(input).toHaveValue(/எங்க எல்லாரும் சினிமா-கு போனோம்/);
  });

  test('Pos_Fun_014', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    
    // Using pressSequentially simulates real typing to trigger the transliteration logic
    await input.pressSequentially(' enakku adhu venam ' ); 
    
    // On this specific site, the converted text stays inside the textarea 
    // or a preview div. Assuming it converts within the textarea:
    await expect(input).toHaveValue(/ எனக்கு அது வேணாம்/);
  });

  test('Pos_Fun_015', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    
    // Using pressSequentially simulates real typing to trigger the transliteration logic
    await input.pressSequentially('  romba romba nalla irukku ' ); 
    
    // On this specific site, the converted text stays inside the textarea 
    // or a preview div. Assuming it converts within the textarea:
    await expect(input).toHaveValue(/ரொம்ப ரொம்ப நல்ல இருக்கு/);
  });

  test('Pos_Fun_016', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    
    // Using pressSequentially simulates real typing to trigger the transliteration logic
    await input.pressSequentially(' ungada vetla ethina pillaiyal ' ); 
    
    // On this specific site, the converted text stays inside the textarea 
    // or a preview div. Assuming it converts within the textarea:
    await expect(input).toHaveValue(/உங்கட வீட்ல எத்தின பிள்ளையள்/);
  });

  test('Pos_Fun_017', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    
    // Using pressSequentially simulates real typing to trigger the transliteration logic
    await input.pressSequentially('konjam help panuvaayaa enaku ' ); 
    
    // On this specific site, the converted text stays inside the textarea 
    // or a preview div. Assuming it converts within the textarea:
    await expect(input).toHaveValue(/கொஞ்சம் ஹெல்ப் பண்ணுவாயா எனக்கு/);
  });
  
  test('Pos_Fun_018', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    
    // Using pressSequentially simulates real typing to trigger the transliteration logic
    await input.pressSequentially('indha document email pananum ' ); 
    
    // On this specific site, the converted text stays inside the textarea 
    // or a preview div. Assuming it converts within the textarea:
    await expect(input).toHaveValue(/இந்த டாக்குமெண்ட் ஈமெயில் பண்ணனும்/);
  });
  
  test('Pos_Fun_019', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    
    // Using pressSequentially simulates real typing to trigger the transliteration logic
    await input.pressSequentially('naan romba nallah samaikiranaan ' ); 
    
    // On this specific site, the converted text stays inside the textarea 
    // or a preview div. Assuming it converts within the textarea:
    await expect(input).toHaveValue(/நான் ரொம்ப நல்லா சமைக்கிறானான்/);
  });


  test('Pos_Fun_020', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    
    // Using pressSequentially simulates real typing to trigger the transliteration logic
    await input.pressSequentially('nalaikku pesalaam naanga ' ); 
    
    // On this specific site, the converted text stays inside the textarea 
    // or a preview div. Assuming it converts within the textarea:
    await expect(input).toHaveValue(/நாளைக்கு பேசலாம் நாங்க/);  
  }); 

  test('Pos_Fun_021', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    
    // Using pressSequentially simulates real typing to trigger the transliteration logic
    await input.pressSequentially('naangal ellarum vilaiyaduvom ' ); 
    
    // On this specific site, the converted text stays inside the textarea 
    // or a preview div. Assuming it converts within the textarea:
    await expect(input).toHaveValue(/நாங்கள் எல்லாரும் விளையாடுவோம்/);  
  }); 

  test('Pos_Fun_022', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    
    // Using pressSequentially simulates real typing to trigger the transliteration logic
    await input.pressSequentially('amma enaku thittinaanga ' ); 
    
    // On this specific site, the converted text stays inside the textarea 
    // or a preview div. Assuming it converts within the textarea:
    await expect(input).toHaveValue(/அம்மா எனக்கு திட்டினாங்க/);  
  }); 

  test('Pos_Fun_023', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    
    // Using pressSequentially simulates real typing to trigger the transliteration logic
    await input.pressSequentially('appa enga ponaar ' ); 
    
    // On this specific site, the converted text stays inside the textarea 
    // or a preview div. Assuming it converts within the textarea:
    await expect(input).toHaveValue(/அப்பா எங்க போனார்/);  
  }); 

  test('Pos_Fun_024', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    
    // Using pressSequentially simulates real typing to trigger the transliteration logic
    await input.pressSequentially('akka morning sapidungalen ' ); 
    
    // On this specific site, the converted text stays inside the textarea 
    // or a preview div. Assuming it converts within the textarea:
    await expect(input).toHaveValue(/அக்கா மோர்னிங் சாப்பிடுங்களேன்/);  
  }); 



  // UI CASE: Testing real-time update
  test('Pos_UI_001 - Real-time conversion trigger', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.pressSequentially('naan ');
    await page.waitForTimeout(1500);
    
    // Check if the value contains Tamil Unicode characters
    const value = await input.inputValue();
    const containsTamil = /[\u0B80-\u0BFF]/.test(value);
    expect(containsTamil).toBe(true);
  });

 
  // NEGATIVE CASE: Symbols
  test('Neg_Fun_001 ', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.fill('next month enaku evalution ');
    
    // Ensure symbols remain symbols
    await expect(input).toHaveValue('நெஸ்ட் மந் எனக்கு ஏவலுஷன் ');
  });

  test('Neg_Fun_002 ', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.fill('@n@ee#nga');
    
    // Ensure symbols remain symbols
    await expect(input).toHaveValue('நீங்க');
  });

 test('Neg_Fun_003 ', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.fill('andha road romba danger-aa irukku');
    
    // Ensure symbols remain symbols
    await expect(input).toHaveValue('அந்த ரோடு ரொம்ப டேஞ்சர்-ஆ இருக்கு');
  });

  test('Neg_Fun_004 ', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.fill('inniki weather romba mosamaa irukku');
    
    // Ensure symbols remain symbols
    await expect(input).toHaveValue('இன்னைக்கு வெதர் ரொம்ப மோசமா இருக்கு');
  });


 test('Neg_Fun_005 ', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.fill('intha hotel food sari illa');
    
    // Ensure symbols remain symbols
    await expect(input).toHaveValue('இந்த ஹோட்டல் பூட்  சரி இல்ல');
  });

 test('Neg_Fun_006 ', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.fill('current illathanala work seiya mudiyala');
    
    // Ensure symbols remain symbols
    await expect(input).toHaveValue('கரண்ட் இல்லாதனல வேக் செய்ய முடியல  ');
  });

  test('Neg_Fun_007 ', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.fill('next month family-aa trip plan pannurom') ;
    
    // Ensure symbols remain symbols
    await expect(input).toHaveValue('நெஸ்ட் மந் பேமிலி ஆ ட்ரிப் பிளான் பண்ணுறோம் ');
  });

  test('Neg_Fun_008 ', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.fill('enaku   romba pasiyaa irukku');
    
    // Ensure symbols remain symbols
    await expect(input).toHaveValue('எனக்கு ரொம்ப பசியா இருக்கு');
  });
   test('Neg_Fun_009 ', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.fill('naan romba safe aa irukaen');
    
    // Ensure symbols remain symbols
    await expect(input).toHaveValue(' நான் ரொம்ப சேவ் ஆ இருக்கேன்');
  });
   test('Neg_Fun_010 ', async ({ page }) => {
    const input = page.locator('#transliterateTextarea');
    await input.fill('volleyball vilayada povamaa ');
    
    // Ensure symbols remain symbols
    await expect(input).toHaveValue('2');
  });

  
});

