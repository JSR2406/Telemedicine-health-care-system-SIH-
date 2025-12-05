import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ArrowLeft, BookOpen, Play, Download, Heart, Baby, Shield, Thermometer } from 'lucide-react';

interface HealthEducationScreenProps {
  userLanguage: 'punjabi' | 'hindi' | 'english';
  onBack: () => void;
  isOnline: boolean;
}

interface HealthArticle {
  id: string;
  title: string;
  category: string;
  content: string;
  videoUrl?: string;
  downloadUrl?: string;
  readTime: string;
}

export function HealthEducationScreen({ userLanguage, onBack, isOnline }: HealthEducationScreenProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedArticle, setSelectedArticle] = useState<HealthArticle | null>(null);

  const categories = [
    { id: 'all', name: 'ਸਾਰੇ', icon: BookOpen },
    { id: 'general', name: 'ਆਮ ਸਿਹਤ', icon: Heart },
    { id: 'children', name: 'ਬੱਚਿਆਂ ਦੀ ਸਿਹਤ', icon: Baby },
    { id: 'prevention', name: 'ਬਚਾਅ', icon: Shield },
    { id: 'fever', name: 'ਬੁਖਾਰ', icon: Thermometer }
  ];

  const healthArticles: HealthArticle[] = [
    {
      id: '1',
      title: 'ਬੁਖਾਰ ਦਾ ਇਲਾਜ ਘਰ ਵਿੱਚ ਕਿਵੇਂ ਕਰੀਏ',
      category: 'fever',
      content: `ਬੁਖਾਰ ਇੱਕ ਆਮ ਸਮੱਸਿਆ ਹੈ ਜੋ ਅਕਸਰ ਇਨਫੈਕਸ਼ਨ ਕਾਰਨ ਹੁੰਦਾ ਹੈ।

ਘਰੇਲੂ ਇਲਾਜ:
• ਬਹੁਤ ਸਾਰਾ ਪਾਣੀ ਪੀਓ
• ਆਰਾਮ ਕਰੋ ਅਤੇ ਸੌਂ
• ਹਲਕੇ ਕਪੜੇ ਪਹਿਨੋ
• ਪੈਰਾਸੀਟਾਮੋਲ ਲੈ ਸਕਦੇ ਹੋ

ਡਾਕਟਰ ਨੂੰ ਕਦੋਂ ਮਿਲੋ:
• ਬੁਖਾਰ 103°F ਤੋਂ ਜ਼ਿਆਦਾ ਹੋਵੇ
• 3 ਦਿਨ ਤੋਂ ਜ਼ਿਆਦਾ ਚੱਲੇ
• ਸਾਹ ਲੈਣ ਵਿੱਚ ਮੁਸ਼ਕਲ ਹੋਵੇ`,
      readTime: '3 ਮਿੰਟ'
    },
    {
      id: '2',
      title: 'ਬੱਚਿਆਂ ਦਾ ਟੀਕਾਕਰਣ ਕਿਉਂ ਜ਼ਰੂਰੀ ਹੈ',
      category: 'children',
      content: `ਟੀਕੇ ਬੱਚਿਆਂ ਨੂੰ ਗੰਭੀਰ ਬਿਮਾਰੀਆਂ ਤੋਂ ਬਚਾਉਂਦੇ ਹਨ।

ਮੁੱਖ ਟੀਕੇ:
• BCG - ਤਪਦਿਕ ਤੋਂ ਬਚਾਅ
• DPT - ਡਿਫਥੀਰੀਆ, ਪਰਟੂਸਿਸ, ਟੈਟਨਸ
• ਪੋਲੀਓ - ਪੋਲੀਓ ਤੋਂ ਬਚਾਅ
• ਖਸਰਾ - ਖਸਰੇ ਤੋਂ ਬਚਾਅ

ਟੀਕਾਕਰਣ ਦੇ ਫ਼ਾਇਦੇ:
• ਜਾਨਲੇਵਾ ਬਿਮਾਰੀਆਂ ਤੋਂ ਬਚਾਅ
• ਭਵਿੱਖ ਵਿੱਚ ਸਿਹਤ ਸਮੱਸਿਆਵਾਂ ਘੱਟ
• ਸਮਾਜ ਦੀ ਸਮੁੱਚੀ ਸਿਹਤ ਬਿਹਤਰ`,
      readTime: '4 ਮਿੰਟ'
    },
    {
      id: '3',
      title: 'ਸਾਫ਼ ਪਾਣੀ ਅਤੇ ਸਫ਼ਾਈ ਦੀ ਮਹੱਤਤਾ',
      category: 'prevention',
      content: `ਸਾਫ਼ ਪਾਣੀ ਅਤੇ ਸਫ਼ਾਈ ਬਹੁਤ ਸਾਰੀਆਂ ਬਿਮਾਰੀਆਂ ਤੋਂ ਬਚਾਉਂਦੀ ਹੈ।

ਪਾਣੀ ਸਾਫ਼ ਕਰਨ ਦੇ ਤਰੀਕੇ:
• ਪਾਣੀ ਨੂੰ 20 ਮਿੰਟ ਉਬਾਲੋ
• ਪਾਣੀ ਫਿਲਟਰ ਦਾ ਵਰਤੋਂ ਕਰੋ
• ਕਲੋਰੀਨ ਦੀ ਗੋਲੀ ਪਾਓ

ਸਫ਼ਾਈ ਦੇ ਨਿਯਮ:
• ਹੱਥ ਧੋਣਾ ਜ਼ਰੂਰੀ
• ਖਾਣਾ ਢੱਕ ਕੇ ਰੱਖੋ
• ਘਰ ਸਾਫ਼ ਰੱਖੋ
• ਟਾਇਲਟ ਦੀ ਸਫ਼ਾਈ ਕਰੋ`,
      readTime: '5 ਮਿੰਟ'
    },
    {
      id: '4',
      title: 'ਸਿਹਤਮੰਦ ਖੁਰਾਕ ਅਤੇ ਪੋਸ਼ਣ',
      category: 'general',
      content: `ਸਿਹਤਮੰਦ ਖੁਰਾਕ ਸਾਡੇ ਸਰੀਰ ਨੂੰ ਤਾਕਤ ਦਿੰਦੀ ਹੈ।

ਸੰਤੁਲਿਤ ਖੁਰਾਕ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਣਾ ਚਾਹੀਦਾ:
• ਅਨਾਜ - ਰੋਟੀ, ਚਾਵਲ
• ਦਾਲਾਂ - ਪ੍ਰੋਟੀਨ ਦਾ ਸਰੋਤ
• ਸਬਜ਼ੀਆਂ - ਵਿਟਾਮਿਨ ਅਤੇ ਮਿਨਰਲ
• ਫਲ - ਵਿਟਾਮਿਨ C
• ਦੁੱਧ - ਕੈਲਸ਼ਿਅਮ

ਖੁਰਾਕ ਦੇ ਨਿਯਮ:
• ਦਿਨ ਵਿੱਚ 3 ਵਾਰ ਖਾਣਾ
• ਪਾਣੀ ਬਹੁਤ ਪੀਣਾ
• ਚੀਨੀ ਅਤੇ ਤੇਲ ਘੱਟ
• ਤਾਜ਼ੇ ਫਲ ਸਬਜ਼ੀਆਂ`,
      readTime: '4 ਮਿੰਟ'
    }
  ];

  const filteredArticles = selectedCategory === 'all' 
    ? healthArticles 
    : healthArticles.filter(article => article.category === selectedCategory);

  if (selectedArticle) {
    return (
      <div className="min-h-screen p-4 pt-16">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <Button variant="ghost" size="icon" onClick={() => setSelectedArticle(null)}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="text-xl">{selectedArticle.title}</h1>
          </div>

          <Card>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{selectedArticle.title}</CardTitle>
                  <p className="text-sm text-gray-600 mt-2">ਪੜ੍ਹਨ ਦਾ ਸਮਾਂ: {selectedArticle.readTime}</p>
                </div>
                <div className="flex gap-2">
                  {selectedArticle.videoUrl && (
                    <Button variant="outline" size="sm" className="gap-1">
                      <Play className="w-3 h-3" />
                      ਵੀਡੀਓ
                    </Button>
                  )}
                  <Button variant="outline" size="sm" className="gap-1">
                    <Download className="w-3 h-3" />
                    ਡਾਊਨਲੋਡ
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="prose max-w-none">
                <div className="whitespace-pre-line text-gray-700 leading-relaxed">
                  {selectedArticle.content}
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="mt-8">
            <h3 className="font-semibold mb-4">ਹੋਰ ਲੇਖ</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {healthArticles
                .filter(article => article.id !== selectedArticle.id)
                .slice(0, 2)
                .map((article) => (
                <Card key={article.id} className="cursor-pointer hover:shadow-lg transition-shadow"
                      onClick={() => setSelectedArticle(article)}>
                  <CardContent className="pt-4">
                    <h4 className="font-medium mb-2 line-clamp-2">{article.title}</h4>
                    <p className="text-sm text-gray-600">ਪੜ੍ਹਨ ਦਾ ਸਮਾਂ: {article.readTime}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 pt-16">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-xl">ਸਿਹਤ ਸਿੱਖਿਆ (Health Education)</h1>
            <p className="text-gray-600 text-sm">
              ਸਿਹਤ ਬਾਰੇ ਮਹੱਤਵਪੂਰਨ ਜਾਣਕਾਰੀ
            </p>
          </div>
        </div>

        {/* Offline Notice */}
        {!isOnline && (
          <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <p className="text-amber-800 text-sm">
              ਆਫਲਾਈਨ ਮੋਡ - ਸਥਾਨਕ ਸਿੱਖਿਆ ਸਮੱਗਰੀ ਦਿਖਾਈ ਜਾ ਰਹੀ ਹੈ
            </p>
          </div>
        )}

        {/* Categories */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory(category.id)}
                className="gap-2"
              >
                <IconComponent className="w-4 h-4" />
                {category.name}
              </Button>
            );
          })}
        </div>

        {/* Featured Article */}
        <Card className="mb-8 bg-gradient-to-r from-blue-50 to-green-50 border-none">
          <CardHeader>
            <div className="flex items-center gap-2 mb-2">
              <Badge className="bg-blue-600">ਫੀਚਰ ਲੇਖ</Badge>
            </div>
            <CardTitle>ਬਰਸਾਤ ਦੇ ਮੌਸਮ ਵਿੱਚ ਸਿਹਤ ਦੀ ਦੇਖਭਾਲ</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 mb-4">
              ਬਰਸਾਤ ਦੇ ਮੌਸਮ ਵਿੱਚ ਇਨਫੈਕਸ਼ਨ ਅਤੇ ਬਿਮਾਰੀਆਂ ਦਾ ਖ਼ਤਰਾ ਵਧ ਜਾਂਦਾ ਹੈ। ਜਾਣੋ ਕਿ ਆਪਣੇ ਪਰਿਵਾਰ ਦੀ ਸਿਹਤ ਦੀ ਰਾਖੀ ਕਿਵੇਂ ਕਰੀਏ।
            </p>
            <div className="flex gap-2">
              <Button size="sm">ਪੜ੍ਹੋ</Button>
              <Button variant="outline" size="sm" className="gap-1">
                <Play className="w-3 h-3" />
                ਵੀਡੀਓ ਦੇਖੋ
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((article) => (
            <Card key={article.id} className="cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => setSelectedArticle(article)}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between mb-2">
                  <Badge variant="outline" className="text-xs">
                    {categories.find(c => c.id === article.category)?.name}
                  </Badge>
                  <span className="text-xs text-gray-500">{article.readTime}</span>
                </div>
                <CardTitle className="text-base line-clamp-2">{article.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 line-clamp-3 mb-4">
                  {article.content.substring(0, 120)}...
                </p>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1">
                    ਪੜ੍ਹੋ
                  </Button>
                  {article.videoUrl && (
                    <Button size="sm" variant="outline" className="gap-1">
                      <Play className="w-3 h-3" />
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredArticles.length === 0 && (
          <Card className="text-center py-12">
            <CardContent>
              <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">ਇਸ ਸ਼੍ਰੇਣੀ ਵਿੱਚ ਕੋਈ ਲੇਖ ਨਹੀਂ</h3>
              <p className="text-gray-600">
                ਹੋਰ ਸ਼੍ਰੇਣੀਆਂ ਵੇਖੋ
              </p>
            </CardContent>
          </Card>
        )}

        {/* Quick Tips */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>ਰੋਜ਼ਾਨਾ ਸਿਹਤ ਸੁਝਾਅ</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-green-50 rounded-lg">
                <h4 className="font-medium mb-2">💧 ਪਾਣੀ ਪੀਣਾ</h4>
                <p className="text-sm text-gray-700">ਦਿਨ ਵਿੱਚ 8-10 ਗਲਾਸ ਪਾਣੀ ਪੀਓ</p>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-medium mb-2">🚶 ਕਸਰਤ</h4>
                <p className="text-sm text-gray-700">ਰੋਜ਼ 30 ਮਿੰਟ ਤੁਰਨਾ ਜ਼ਰੂਰੀ</p>
              </div>
              <div className="p-4 bg-orange-50 rounded-lg">
                <h4 className="font-medium mb-2">🧼 ਸਫ਼ਾਈ</h4>
                <p className="text-sm text-gray-700">ਹੱਥ ਧੋਣੇ ਬਹੁਤ ਜ਼ਰੂਰੀ</p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <h4 className="font-medium mb-2">😴 ਨੀਂਦ</h4>
                <p className="text-sm text-gray-700">7-8 ਘੰਟੇ ਦੀ ਨੀਂਦ ਲਓ</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}