import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Star, ArrowLeft, ThumbsUp, MessageCircle, TrendingUp, User } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface FeedbackScreenProps {
  userLanguage: 'punjabi' | 'hindi' | 'english';
  onBack: () => void;
  isOnline: boolean;
  consultationData?: {
    doctorId: string;
    doctorName: string;
    date: string;
    consultationId: string;
  };
}

interface FeedbackData {
  doctorRating: number;
  appRating: number;
  doctorFeedback: string;
  appFeedback: string;
  wouldRecommend: boolean;
}

export function FeedbackScreen({ userLanguage, onBack, isOnline, consultationData }: FeedbackScreenProps) {
  const [feedback, setFeedback] = useState<FeedbackData>({
    doctorRating: 0,
    appRating: 0,
    doctorFeedback: '',
    appFeedback: '',
    wouldRecommend: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showThankYou, setShowThankYou] = useState(false);

  const translations = {
    punjabi: {
      title: 'ਤੁਹਾਡੀ ਰਾਏ',
      subtitle: 'ਸਾਡੀ ਸੇਵਾ ਸੁਧਾਰਨ ਵਿੱਚ ਸਾਡੀ ਮਦਦ ਕਰੋ',
      doctorRating: 'ਡਾਕਟਰ ਨੂੰ ਰੇਟਿੰਗ ਦਿਓ',
      appRating: 'ਐਪ ਨੂੰ ਰੇਟਿੰਗ ਦਿਓ',
      doctorFeedback: 'ਡਾਕਟਰ ਬਾਰੇ ਤੁਹਾਡੇ ਵਿਚਾਰ',
      appFeedback: 'ਐਪ ਬਾਰੇ ਤੁਹਾਡੇ ਵਿਚਾਰ',
      doctorPlaceholder: 'ਡਾਕਟਰ ਦੀ ਸੇਵਾ ਬਾਰੇ ਆਪਣੇ ਵਿਚਾਰ ਸਾਂਝੇ ਕਰੋ...',
      appPlaceholder: 'ਐਪ ਦੀ ਵਰਤੋਂ ਬਾਰੇ ਆਪਣੇ ਵਿਚਾਰ ਸਾਂਝੇ ਕਰੋ...',
      recommend: 'ਕੀ ਤੁਸੀਂ ਦੂਜਿਆਂ ਨੂੰ ਸਿਫਾਰਸ਼ ਕਰੋਗੇ?',
      yes: 'ਹਾਂ',
      no: 'ਨਹੀਂ',
      submit: 'ਫੀਡਬੈਕ ਭੇਜੋ',
      submitting: 'ਭੇਜਿਆ ਜਾ ਰਿਹਾ ਹੈ...',
      thankYou: 'ਧੰਨਵਾਦ!',
      thankYouMessage: 'ਤੁਹਾਡੀ ਰਾਏ ਸਾਡੇ ਲਈ ਬਹੁਤ ਕੀਮਤੀ ਹੈ। ਇਹ ਸਾਨੂੰ ਬਿਹਤਰ ਸੇਵਾ ਪ੍ਰਦਾਨ ਕਰਨ ਵਿੱਚ ਮਦਦ ਕਰੇਗੀ।',
      backToHome: 'ਘਰ ਵਾਪਸ ਜਾਓ',
      selectRating: 'ਰੇਟਿੰਗ ਚੁਣੋ'
    },
    hindi: {
      title: 'आपकी राय',
      subtitle: 'हमारी सेवा सुधारने में हमारी मदद करें',
      doctorRating: 'डॉक्टर को रेटिंग दें',
      appRating: 'ऐप को रेटिंग दें',
      doctorFeedback: 'डॉक्टर के बारे में आपके विचार',
      appFeedback: 'ऐप के बारे में आपके विचार',
      doctorPlaceholder: 'डॉक्टर की सेवा के बारे में अपने विचार साझा करें...',
      appPlaceholder: 'ऐप के उपयोग के बारे में अपने विचार साझा करें...',
      recommend: 'क्या आप दूसरों को सिफारिश करेंगे?',
      yes: 'हाँ',
      no: 'नहीं',
      submit: 'फीडबैक भेजें',
      submitting: 'भेजा जा रहा है...',
      thankYou: 'धन्यवाद!',
      thankYouMessage: 'आपकी राय हमारे लिए बहुत कीमती है। यह हमें बेहतर सेवा प्रदान करने में मदद करेगी।',
      backToHome: 'होम पर वापस जाएं',
      selectRating: 'रेटिंग चुनें'
    },
    english: {
      title: 'Your Feedback',
      subtitle: 'Help us improve our service',
      doctorRating: 'Rate the Doctor',
      appRating: 'Rate the App',
      doctorFeedback: 'Your thoughts about the doctor',
      appFeedback: 'Your thoughts about the app',
      doctorPlaceholder: 'Share your experience with the doctor\'s service...',
      appPlaceholder: 'Share your experience using the app...',
      recommend: 'Would you recommend us to others?',
      yes: 'Yes',
      no: 'No',
      submit: 'Submit Feedback',
      submitting: 'Submitting...',
      thankYou: 'Thank You!',
      thankYouMessage: 'Your feedback is very valuable to us. It will help us provide better service.',
      backToHome: 'Back to Home',
      selectRating: 'Select Rating'
    }
  };

  const t = translations[userLanguage];

  const StarRating = ({ rating, setRating, label }: { rating: number; setRating: (rating: number) => void; label: string }) => (
    <div className="space-y-2">
      <label className="block font-medium">{label}</label>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => setRating(star)}
            className="p-1 hover:scale-110 transition-transform"
          >
            <Star 
              className={`h-8 w-8 ${
                star <= rating 
                  ? 'fill-yellow-400 text-yellow-400' 
                  : 'text-gray-300 dark:text-gray-600'
              }`}
            />
          </button>
        ))}
      </div>
      <p className="text-sm text-gray-600 dark:text-gray-400">
        {rating > 0 ? `${rating} out of 5 stars` : t.selectRating}
      </p>
    </div>
  );

  const handleSubmit = async () => {
    if (feedback.doctorRating === 0) {
      toast.error('Please rate the doctor');
      return;
    }
    if (feedback.appRating === 0) {
      toast.error('Please rate the app');
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Mock feedback submission
    console.log('Feedback submitted:', {
      ...feedback,
      consultationData,
      timestamp: new Date().toISOString()
    });

    setIsSubmitting(false);
    setShowThankYou(true);
    toast.success('Feedback submitted successfully!');
  };

  if (showThankYou) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center py-16">
            <div className="bg-green-100 dark:bg-green-900/20 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
              <ThumbsUp className="h-12 w-12 text-green-600 dark:text-green-400" />
            </div>
            <h1 className="text-3xl mb-4 text-green-800 dark:text-green-300">{t.thankYou}</h1>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-md mx-auto">
              {t.thankYouMessage}
            </p>
            <Button onClick={onBack} size="lg">
              {t.backToHome}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center mb-6">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={onBack}
            className="mr-4"
          >
            <ArrowLeft className="h-6 w-6" />
          </Button>
          <div>
            <h1 className="text-2xl mb-1">{t.title}</h1>
            <p className="text-gray-600 dark:text-gray-300">{t.subtitle}</p>
          </div>
        </div>

        {/* Consultation Info */}
        {consultationData && (
          <Card className="mb-6 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <User className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                <div>
                  <p className="font-medium">{consultationData.doctorName}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{consultationData.date}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="space-y-6">
          {/* Doctor Rating */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                {t.doctorRating}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <StarRating 
                rating={feedback.doctorRating}
                setRating={(rating) => setFeedback(prev => ({ ...prev, doctorRating: rating }))}
                label=""
              />
              <div className="mt-4">
                <label className="block font-medium mb-2">{t.doctorFeedback}</label>
                <Textarea
                  placeholder={t.doctorPlaceholder}
                  value={feedback.doctorFeedback}
                  onChange={(e) => setFeedback(prev => ({ ...prev, doctorFeedback: e.target.value }))}
                  rows={4}
                />
              </div>
            </CardContent>
          </Card>

          {/* App Rating */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5" />
                {t.appRating}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <StarRating 
                rating={feedback.appRating}
                setRating={(rating) => setFeedback(prev => ({ ...prev, appRating: rating }))}
                label=""
              />
              <div className="mt-4">
                <label className="block font-medium mb-2">{t.appFeedback}</label>
                <Textarea
                  placeholder={t.appPlaceholder}
                  value={feedback.appFeedback}
                  onChange={(e) => setFeedback(prev => ({ ...prev, appFeedback: e.target.value }))}
                  rows={4}
                />
              </div>
            </CardContent>
          </Card>

          {/* Recommendation */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                {t.recommend}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4">
                <Button
                  variant={feedback.wouldRecommend ? "default" : "outline"}
                  onClick={() => setFeedback(prev => ({ ...prev, wouldRecommend: true }))}
                  className="flex-1"
                >
                  <ThumbsUp className="h-4 w-4 mr-2" />
                  {t.yes}
                </Button>
                <Button
                  variant={!feedback.wouldRecommend && feedback.doctorRating > 0 ? "destructive" : "outline"}
                  onClick={() => setFeedback(prev => ({ ...prev, wouldRecommend: false }))}
                  className="flex-1"
                >
                  {t.no}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Submit Button */}
          <Button 
            onClick={handleSubmit}
            disabled={isSubmitting || !isOnline}
            className="w-full bg-blue-600 hover:bg-blue-700"
            size="lg"
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                {t.submitting}
              </>
            ) : (
              t.submit
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}